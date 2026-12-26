/* YRY · Leo Vélez Tattoo · conexión con Firebase (Firestore + Auth) por REST, sin librerías externas. */
var FB = { p: 'leo-velez-citas', k: 'AIzaSyCNiKyi7MyfhGXO2U5RLePh2PIk0GTabjc' };
FB.base = 'https://firestore.googleapis.com/v1/projects/' + FB.p + '/databases/(default)/documents';
FB.toV = function (v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'string') return { stringValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(FB.toV) } };
  var f = {}; for (var k in v) if (v[k] !== undefined) f[k] = FB.toV(v[k]);
  return { mapValue: { fields: f } };
};
FB.fromV = function (x) {
  if (!x) return null;
  if ('stringValue' in x) return x.stringValue;
  if ('integerValue' in x) return +x.integerValue;
  if ('doubleValue' in x) return x.doubleValue;
  if ('booleanValue' in x) return x.booleanValue;
  if ('nullValue' in x) return null;
  if ('timestampValue' in x) return x.timestampValue;
  if ('arrayValue' in x) return (x.arrayValue.values || []).map(FB.fromV);
  if ('mapValue' in x) { var o = {}, f = x.mapValue.fields || {}; for (var k in f) o[k] = FB.fromV(f[k]); return o; }
  return null;
};
FB.fields = function (o) { var f = {}; for (var k in o) if (o[k] !== undefined) f[k] = FB.toV(o[k]); return f; };
FB.doc = function (d) { var o = {}; var f = d.fields || {}; for (var k in f) o[k] = FB.fromV(f[k]); o._id = d.name.split('/').pop(); o._upd = d.updateTime; return o; };
FB.req = function (method, url, body, token) {
  var h = { 'Content-Type': 'application/json' };
  if (token) h.Authorization = 'Bearer ' + token;
  return fetch(url + (url.indexOf('?') < 0 ? '?' : '&') + 'key=' + FB.k, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' })
    .then(function (r) { return r.text().then(function (t) { var j = null; try { j = t ? JSON.parse(t) : {}; } catch (e) { } if (!r.ok) { var err = new Error((j && j.error && (j.error.message || j.error.status)) || ('HTTP ' + r.status)); err.status = r.status; throw err; } return j; }); });
};
FB.get = function (path, token) { return FB.req('GET', FB.base + '/' + path, null, token).then(FB.doc); };
/* Guarda un documento completo (crea o reemplaza) */
FB.set = function (path, obj, token) { return FB.req('PATCH', FB.base + '/' + path, { fields: FB.fields(obj) }, token).then(FB.doc); };
/* Actualiza solo unos campos */
FB.update = function (path, obj, token) {
  var q = Object.keys(obj).map(function (k) { return 'updateMask.fieldPaths=' + encodeURIComponent(k); }).join('&');
  return FB.req('PATCH', FB.base + '/' + path + '?' + q + '&currentDocument.exists=true', { fields: FB.fields(obj) }, token).then(FB.doc);
};
/* Crea un documento con la hora del servidor en "creado" */
FB.createWithTime = function (col, id, obj, token) {
  var name = 'projects/' + FB.p + '/databases/(default)/documents/' + col + '/' + id;
  return FB.req('POST', FB.base.replace(/\/documents$/, '/documents:commit'), {
    writes: [{ update: { name: name, fields: FB.fields(obj) }, currentDocument: { exists: false }, updateTransforms: [{ fieldPath: 'creado', setToServerValue: 'REQUEST_TIME' }] }]
  }, token);
};
FB.query = function (q, token) {
  return FB.req('POST', FB.base + ':runQuery', { structuredQuery: q }, token).then(function (rows) {
    return (rows || []).filter(function (r) { return r.document; }).map(function (r) { return FB.doc(r.document); });
  });
};
FB.del = function (path, token) { return FB.req('DELETE', FB.base + '/' + path, null, token); };
FB.id = function (n) { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789', s = '', r = new Uint8Array(n || 20); crypto.getRandomValues(r); for (var i = 0; i < r.length; i++) s += a[r[i] % a.length]; return s; };

/* ===== Inicio de sesión del personal (correo y contraseña) ===== */
var AUTH = { key: 'leo-sesion' };
AUTH.load = function () { try { return JSON.parse(localStorage.getItem(AUTH.key) || 'null'); } catch (e) { return null; } };
AUTH.save = function (s) { try { if (s) localStorage.setItem(AUTH.key, JSON.stringify(s)); else localStorage.removeItem(AUTH.key); } catch (e) { } AUTH.s = s; };
AUTH.s = AUTH.load();
AUTH.call = function (what, body) { return FB.req('POST', 'https://identitytoolkit.googleapis.com/v1/accounts:' + what, body); };
AUTH.keep = function (j) {
  var s = { email: j.email || (AUTH.s && AUTH.s.email), id: j.idToken || j.id_token, rt: j.refreshToken || j.refresh_token, exp: Date.now() + ((+(j.expiresIn || j.expires_in) || 3600) - 120) * 1000 };
  AUTH.save(s); return s;
};
AUTH.login = function (email, pass) { return AUTH.call('signInWithPassword', { email: email, password: pass, returnSecureToken: true }).then(AUTH.keep).then(AUTH.check); };
AUTH.signup = function (email, pass) {
  return AUTH.call('signUp', { email: email, password: pass, returnSecureToken: true }).then(AUTH.keep).then(function (s) {
    return AUTH.call('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: s.id }).then(function () { return s; });
  });
};
AUTH.reset = function (email) { return AUTH.call('sendOobCode', { requestType: 'PASSWORD_RESET', email: email }); };
AUTH.check = function (s) {
  return AUTH.call('lookup', { idToken: s.id }).then(function (j) {
    var u = (j.users || [])[0] || {};
    s.verified = !!u.emailVerified; AUTH.save(s);
    if (!s.verified) return AUTH.call('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: s.id }).catch(function () { }).then(function () { var e = new Error('EMAIL_NOT_VERIFIED'); throw e; });
    return s;
  });
};
AUTH.token = function () {
  var s = AUTH.s; if (!s) return Promise.reject(new Error('NO_SESSION'));
  if (Date.now() < s.exp) return Promise.resolve(s.id);
  return fetch('https://securetoken.googleapis.com/v1/token?key=' + FB.k, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(s.rt) })
    .then(function (r) { return r.json().then(function (j) { if (!r.ok) { AUTH.save(null); throw new Error('NO_SESSION'); } return AUTH.keep(j).id; }); });
};
AUTH.logout = function () { AUTH.save(null); };
AUTH.msg = function (e) {
  var m = (e && e.message) || '';
  if (/EMAIL_NOT_VERIFIED/.test(m)) return 'Te hemos enviado un correo para confirmar tu dirección. Ábrelo, pulsa el enlace y vuelve a entrar.';
  if (/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND/.test(m)) return 'Correo o contraseña incorrectos.';
  if (/EMAIL_EXISTS/.test(m)) return 'Ya existe una cuenta con ese correo. Entra con tu contraseña.';
  if (/WEAK_PASSWORD/.test(m)) return 'La contraseña tiene que tener al menos 6 caracteres.';
  if (/TOO_MANY_ATTEMPTS/.test(m)) return 'Demasiados intentos. Espera unos minutos.';
  if (/PERMISSION_DENIED|403/.test(m)) return 'Esta cuenta no tiene permiso. Pide a YRY que la autorice.';
  if (/Failed to fetch|NetworkError/.test(m)) return 'Sin conexión a internet.';
  return 'Error: ' + m;
};
function eur2(n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ',') + ' €'; }
