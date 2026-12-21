/* =========================================================
   Subloop prototype: the small engine behind it.
   You don't need to edit this file. It takes the screens from the
   <template> in index.html, fills in the {{values}} that app.js
   calculates, and redraws only what changed after every tap.
   ========================================================= */
(function () {
  "use strict";

  // Base class for the prototype logic in app.js
  function DCLogic(props) { this.props = props; this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    Object.assign(this.state, patch);
    if (this._draw) {
      this._draw();
      if (this.componentDidUpdate) this.componentDidUpdate();
    }
  };
  window.DCLogic = DCLogic;

  var uid = 1;

  /* ---------- 1. Filling in {{values}} ---------- */
  function get(scope, key) {
    key = key.trim();
    if (key === "true") return true;
    if (key === "false") return false;
    return key.split(".").reduce(function (o, p) { return o == null ? undefined : o[p]; }, scope);
  }
  function fill(text, scope) {
    var whole = text.match(/^\s*\{\{([^}]*)\}\}\s*$/);
    if (whole) return get(scope, whole[1]);
    return text.replace(/\{\{([^}]*)\}\}/g, function (_, key) {
      var v = get(scope, key);
      return v == null ? "" : v;
    });
  }

  /* ---------- 2. Template → description of the screen ---------- */
  function children(src, scope, path) {
    var out = [];
    src.childNodes.forEach(function (n) { describe(n, out, scope, path); });
    return out;
  }
  function describe(n, out, scope, path) {
    n._id = n._id || uid++;
    var key = n._id + path;
    if (n.nodeType === 3) {
      var text = fill(n.data, scope);
      out.push({ key: key, text: text == null || text === false ? "" : String(text) });
      return;
    }
    if (n.nodeType !== 1) return;
    if (n.localName === "sc-if") {
      if (fill(n.getAttribute("value"), scope)) out.push.apply(out, children(n, scope, path));
      return;
    }
    if (n.localName === "sc-for") {
      (fill(n.getAttribute("list"), scope) || []).forEach(function (item, i) {
        var inner = Object.create(scope);
        inner[n.getAttribute("as")] = item;
        inner.$index = i;
        out.push.apply(out, children(n, inner, path + "." + i));
      });
      return;
    }
    var attrs = {}, events = {}, ref = null;
    Array.prototype.forEach.call(n.attributes, function (a) {
      var v = fill(a.value, scope);
      if (a.name === "ref") { ref = v; return; }
      if (/^on/i.test(a.name)) {
        var type = a.name.slice(2).toLowerCase();
        if (typeof v === "function") events[type === "change" ? "input" : type] = v;
        return;
      }
      if (v == null || (v === false && !/^aria-/.test(a.name))) return;
      attrs[a.name] = String(v);
    });
    out.push({ key: key, tag: n.localName, ns: n.namespaceURI, attrs: attrs, events: events, ref: ref, kids: children(n, scope, path) });
  }

  /* ---------- 3. Description → page (only the differences) ---------- */
  function setRef(ref, el) { if (typeof ref === "function") ref(el); }
  function setAttr(el, name, value) {
    if (name === "value" && "value" in el) { if (el.value !== value) el.value = value; }
    else el.setAttribute(name, value);
  }
  function listen(el, events) {
    el._events = el._events || {};
    Object.keys(events).forEach(function (type) {
      if (!(type in el._events)) {
        el.addEventListener(type, function (e) { if (el._events[type]) el._events[type](e); });
      }
    });
    Object.keys(el._events).forEach(function (type) { el._events[type] = null; });
    Object.assign(el._events, events);
  }
  function create(v) {
    if ("text" in v) return (v.el = document.createTextNode(v.text));
    v.el = document.createElementNS(v.ns, v.tag);
    Object.keys(v.attrs).forEach(function (a) { setAttr(v.el, a, v.attrs[a]); });
    listen(v.el, v.events);
    v.kids.forEach(function (c) { v.el.appendChild(create(c)); });
    setRef(v.ref, v.el);
    return v.el;
  }
  function forget(v) {
    if (v.ref) setRef(v.ref, null);
    (v.kids || []).forEach(forget);
  }
  function patch(parent, before, after) {
    var old = {}, kept = {};
    before.forEach(function (v) { old[v.key] = v; });
    after.forEach(function (v) { kept[v.key] = true; });
    before.forEach(function (v) { if (!kept[v.key]) { forget(v); v.el.remove(); } });

    var at = parent.firstChild;
    after.forEach(function (v) {
      var was = old[v.key];
      if (!was) create(v);
      else {
        v.el = was.el;
        if ("text" in v) { if (v.text !== was.text) v.el.data = v.text; }
        else {
          Object.keys(v.attrs).forEach(function (a) {
            if (a === "value" || v.attrs[a] !== was.attrs[a]) setAttr(v.el, a, v.attrs[a]);
          });
          Object.keys(was.attrs).forEach(function (a) { if (!(a in v.attrs)) v.el.removeAttribute(a); });
          listen(v.el, v.events);
          patch(v.el, was.kids, v.kids);
          setRef(v.ref, v.el);
        }
      }
      if (v.el === at) at = at.nextSibling;
      else parent.insertBefore(v.el, at);
    });
  }

  /* ---------- 4. Start ---------- */
  window.startPrototype = function (Logic, template, host, onDraw) {
    var app = new Logic({}), shown = [];
    app._draw = function () {
      var values = app.renderVals();
      var next = children(template.content, values, "");
      patch(host, shown, next);
      shown = next;
      onDraw(app.state, values);
    };
    app._draw();
  };
})();
