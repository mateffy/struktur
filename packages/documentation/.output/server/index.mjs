globalThis.__nitro_main__ = import.meta.url;
import { a as NodeResponse, s as serve } from "./_libs/srvx.mjs";
import { d as defineHandler, H as HTTPError, t as toEventHandler, a as defineLazyEventHandler, b as H3Core, c as toRequest } from "./_libs/h3.mjs";
import { d as decodePath, w as withLeadingSlash, a as withoutTrailingSlash, j as joinURL } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import "node:http";
import "node:stream";
import "node:https";
import "node:http2";
import "./_libs/rou3.mjs";
function lazyService(loader) {
  let promise, mod;
  return {
    fetch(req) {
      if (mod) {
        return mod.fetch(req);
      }
      if (!promise) {
        promise = loader().then((_mod) => mod = _mod.default || _mod);
      }
      return promise.then((mod2) => mod2.fetch(req));
    }
  };
}
const services = {
  ["ssr"]: lazyService(() => import("./_ssr/index.mjs"))
};
globalThis.__nitro_vite_envs__ = services;
const errorHandler$1 = (error, event) => {
  const res = defaultHandler(error, event);
  return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled;
  const status = error.status || 500;
  const url = event.url || new URL(event.req.url);
  if (status === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]"].filter(Boolean).join(" ");
    console.error(`[request error] ${tags} [${event.req.method}] ${url}
`, error);
  }
  const headers2 = {
    "content-type": "application/json",
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": "no-referrer",
    "content-security-policy": "script-src 'none'; frame-ancestors 'none';"
  };
  if (status === 404 || !event.res.headers.has("cache-control")) {
    headers2["cache-control"] = "no-cache";
  }
  const body = {
    error: true,
    url: url.href,
    status,
    statusText: error.statusText,
    message: isSensitive ? "Server Error" : error.message,
    data: isSensitive ? void 0 : error.data
  };
  return {
    status,
    statusText: error.statusText,
    headers: headers2,
    body
  };
}
const errorHandlers = [errorHandler$1];
async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      const response = await handler(error, event, { defaultHandler });
      if (response) {
        return response;
      }
    } catch (error2) {
      console.error(error2);
    }
  }
}
const headers = ((m) => function headersRouteRule(event) {
  for (const [key2, value] of Object.entries(m.options || {})) {
    event.res.headers.set(key2, value);
  }
});
const assets = {
  "/CNAME": {
    "type": "text/plain; charset=utf-8",
    "etag": '"b-vMwX+cTl5yDqPfvnjJ2Kk+BC1jQ"',
    "mtime": "2026-11-30T17:18:51.389Z",
    "size": 11,
    "path": "../public/CNAME"
  },
  "/robots.txt": {
    "type": "text/plain; charset=utf-8",
    "etag": '"54-27YkLnzMRlD02mdrFv6Zn4DzW6g"',
    "mtime": "2026-11-30T17:18:51.390Z",
    "size": 84,
    "path": "../public/robots.txt"
  },
  "/og.webp": {
    "type": "image/webp",
    "etag": '"12188-ykRjcBdmG+pYeqTXC7Po00GnnmM"',
    "mtime": "2026-11-30T17:18:51.389Z",
    "size": 74120,
    "path": "../public/og.webp"
  },
  "/sitemap.xml": {
    "type": "application/xml",
    "etag": '"1717-3QbcGIPhEBJKyawqK9luwqYu7OI"',
    "mtime": "2026-11-30T17:18:51.390Z",
    "size": 5911,
    "path": "../public/sitemap.xml"
  },
  "/assets/_-CBmQ1H5F.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"19a-S+YfDm0VFl9BCCsnCm6ScHzt9eg"',
    "mtime": "2026-11-30T17:18:51.945Z",
    "size": 410,
    "path": "../public/assets/_-CBmQ1H5F.js"
  },
  "/struktur-icon-empty.webp": {
    "type": "image/webp",
    "etag": '"143c8-eF6w2WrlPD1r3NQAPJ9VTFEYfqs"',
    "mtime": "2026-11-30T17:18:51.392Z",
    "size": 82888,
    "path": "../public/struktur-icon-empty.webp"
  },
  "/assets/algolia-CfKKhsrI-BZNYEQ12.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2fe-QHzGDERE0PvE2qDFz/3NQTxAn78"',
    "mtime": "2026-11-30T17:18:51.949Z",
    "size": 766,
    "path": "../public/assets/algolia-CfKKhsrI-BZNYEQ12.js"
  },
  "/assets/artifact-format-DXAqPYkS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"10ca4-lfzVf19jvp3qJwCxnkTYN1mL/yI"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 68772,
    "path": "../public/assets/artifact-format-DXAqPYkS.js"
  },
  "/assets/building-autonomous-extraction-agent-CFOzy1T9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"d1d2-TyuS//FLyGWYq6G5bs8bJiyLcjg"',
    "mtime": "2026-11-30T17:18:51.950Z",
    "size": 53714,
    "path": "../public/assets/building-autonomous-extraction-agent-CFOzy1T9.js"
  },
  "/assets/_-DMIDwvta.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"19a-j5PxJqxUjKLKtjSZ+Tmqukix2Kk"',
    "mtime": "2026-11-30T17:18:51.951Z",
    "size": 410,
    "path": "../public/assets/_-DMIDwvta.js"
  },
  "/assets/_-XLuY2bMe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"19d-OQ8G27BUxOpHDZXR9dw7s1Eb9nw"',
    "mtime": "2026-11-30T17:18:51.945Z",
    "size": 413,
    "path": "../public/assets/_-XLuY2bMe.js"
  },
  "/assets/config-Dar8-s0u.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"10030-6aB7w6GGezQZVc4l+9dX/GhPgZs"',
    "mtime": "2026-11-30T17:18:51.951Z",
    "size": 65584,
    "path": "../public/assets/config-Dar8-s0u.js"
  },
  "/assets/docker-CQh1Oj2F.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9e6a-3g4hxMHAtzLE4UbnFznjkyeo3Bc"',
    "mtime": "2026-11-30T17:18:51.951Z",
    "size": 40554,
    "path": "../public/assets/docker-CQh1Oj2F.js"
  },
  "/assets/chunking-validation-retries-DneMcJJk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"11fee-fiaQQoIMBzJeDGGeHKJ7uah80Mg"',
    "mtime": "2026-11-30T17:18:51.949Z",
    "size": 73710,
    "path": "../public/assets/chunking-validation-retries-DneMcJJk.js"
  },
  "/assets/agent-vs-simple-vs-parallel-Bsky0NAI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"11919-g5kXNQQCWqWlePsvp8dnsQHzhh0"',
    "mtime": "2026-11-30T17:18:51.949Z",
    "size": 71961,
    "path": "../public/assets/agent-vs-simple-vs-parallel-Bsky0NAI.js"
  },
  "/assets/document-parsing-DoDiqsky.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"20ad9-lQ8qi3GhT7S3QvEu7WxZrqt2DeQ"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 133849,
    "path": "../public/assets/document-parsing-DoDiqsky.js"
  },
  "/assets/enrich-records-CbJXWQ2u.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9d48-bQuoOF4f4AQq/8W6/XJ54GKoaro"',
    "mtime": "2026-11-30T17:18:51.953Z",
    "size": 40264,
    "path": "../public/assets/enrich-records-CbJXWQ2u.js"
  },
  "/assets/extract-BYCwJEiz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"103c6-A9voflIYrdvISmiMgN98DlBYOP8"',
    "mtime": "2026-11-30T17:18:51.951Z",
    "size": 66502,
    "path": "../public/assets/extract-BYCwJEiz.js"
  },
  "/assets/extract-C1ob_wd9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4169-LwYiX6/5KsesYzSiY0KTE6RPflc"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 16745,
    "path": "../public/assets/extract-C1ob_wd9.js"
  },
  "/assets/extract-realestate-BKGqkz4E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a064-wCg04ilHu8ZYRWgSG6ci6BPkWAs"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 41060,
    "path": "../public/assets/extract-realestate-BKGqkz4E.js"
  },
  "/assets/extract-invoice-CubVEnal.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"8c87-dIpQBjShX/nktlL5CjX5KdwMK54"',
    "mtime": "2026-11-30T17:18:51.953Z",
    "size": 35975,
    "path": "../public/assets/extract-invoice-CubVEnal.js"
  },
  "/assets/chunking-yDPJ_iSy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3e42-0LRviG+WX2bM9Dxgqav1qHVucO4"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 15938,
    "path": "../public/assets/chunking-yDPJ_iSy.js"
  },
  "/assets/extracting-invoices-at-scale-CvBkLTrg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"17232-94fHMlxiFc7F7htEqJQyL4kvr14"',
    "mtime": "2026-11-30T17:18:51.950Z",
    "size": 94770,
    "path": "../public/assets/extracting-invoices-at-scale-CvBkLTrg.js"
  },
  "/assets/events-CrYZDLDa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a9a1-hND1nGaSCa43e0eN98EAcLFzfCI"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 43425,
    "path": "../public/assets/events-CrYZDLDa.js"
  },
  "/assets/fetch-D_OY-eAB-BXhSS5YA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1a0-YxUSDvvrpQzEtggJeyvfGNz+bSc"',
    "mtime": "2026-11-30T17:18:51.949Z",
    "size": 416,
    "path": "../public/assets/fetch-D_OY-eAB-BXhSS5YA.js"
  },
  "/assets/fields-C27hfcF5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"122c9-1fVWz7oF9uUvDWCabCguIxYvrMo"',
    "mtime": "2026-11-30T17:18:51.951Z",
    "size": 74441,
    "path": "../public/assets/fields-C27hfcF5.js"
  },
  "/assets/index-B1OadbcG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"c78-QuATNjcmdDhY4Ho8DkLsAAj+spE"',
    "mtime": "2026-11-30T17:18:51.953Z",
    "size": 3192,
    "path": "../public/assets/index-B1OadbcG.js"
  },
  "/assets/index-BqXXoEG9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"81b-gxK74e5FcHui9fWkZRiGC7EvPjk"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 2075,
    "path": "../public/assets/index-BqXXoEG9.js"
  },
  "/assets/index-C7sa7tDd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5b96-jlPMUM7tw8UnEzhYACwdVqZ4zTQ"',
    "mtime": "2026-11-30T17:18:51.945Z",
    "size": 23446,
    "path": "../public/assets/index-C7sa7tDd.js"
  },
  "/assets/index-CbbztqpE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3595-cUacBFrlbKm1naPTZoWcRAxJU4w"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 13717,
    "path": "../public/assets/index-CbbztqpE.js"
  },
  "/assets/index-CqB7iod9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"d01-6XRQsxdPV+GyFwmA9I2HBg4IegQ"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 3329,
    "path": "../public/assets/index-CqB7iod9.js"
  },
  "/assets/index-CxvDs6Lh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"28e1-AZwPsHRyjXx0BenmoG5CAMzgNoA"',
    "mtime": "2026-11-30T17:18:51.945Z",
    "size": 10465,
    "path": "../public/assets/index-CxvDs6Lh.js"
  },
  "/assets/index-Djvtpj6S.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e98-48VXXF0KUNMDRSVueavG8hhjeOY"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 3736,
    "path": "../public/assets/index-Djvtpj6S.js"
  },
  "/assets/index-KLHGTVof.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"df9-ygk17GyC7FOhPJsgapjuWHNeh4Q"',
    "mtime": "2026-11-30T17:18:51.950Z",
    "size": 3577,
    "path": "../public/assets/index-KLHGTVof.js"
  },
  "/assets/index-aawTp13-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"92c2-NGMNQzgQ8jLd/+YSxINpwWnUbAE"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 37570,
    "path": "../public/assets/index-aawTp13-.js"
  },
  "/assets/index-uE6zl0va.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"41f-pzVLc5qNydzDMWX/S11ADcVzxvY"',
    "mtime": "2026-11-30T17:18:51.952Z",
    "size": 1055,
    "path": "../public/assets/index-uE6zl0va.js"
  },
  "/assets/index-wR4ZWdqT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2af6-96ieYzOBOD6xjuHEiiorclUJ8iU"',
    "mtime": "2026-11-30T17:18:51.950Z",
    "size": 10998,
    "path": "../public/assets/index-wR4ZWdqT.js"
  },
  "/assets/installation-BxLFF6Zn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"61f9-jecfVAyUljekdLZwuBxY2HIVzIk"',
    "mtime": "2026-11-30T17:18:51.951Z",
    "size": 25081,
    "path": "../public/assets/installation-BxLFF6Zn.js"
  },
  "/assets/installation-CkoCuYeq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"95af-7lSow0vDgoeB04U39KETnnlHpuo"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 38319,
    "path": "../public/assets/installation-CkoCuYeq.js"
  },
  "/assets/installation-D_mqN_N1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"24ed-dGgsLn218bQx9t+tLvCecRNDSBA"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 9453,
    "path": "../public/assets/installation-D_mqN_N1.js"
  },
  "/assets/instructor-DoBH0GMe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e9d6-F7ciWIF+jDabhy7hUTL5oPAclgU"',
    "mtime": "2026-11-30T17:18:51.950Z",
    "size": 59862,
    "path": "../public/assets/instructor-DoBH0GMe.js"
  },
  "/assets/llamaindex-CfpcTf_g.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"753a-H8tNKy+iqPT/UBV5RYIjz/gHd/c"',
    "mtime": "2026-11-30T17:18:51.951Z",
    "size": 30010,
    "path": "../public/assets/llamaindex-CfpcTf_g.js"
  },
  "/assets/main-Dz2EFaUk.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"14c20-5S2y9n56cG0DRUIRUpDTV8pF+TI"',
    "mtime": "2026-11-30T17:18:51.944Z",
    "size": 85024,
    "path": "../public/assets/main-Dz2EFaUk.css"
  },
  "/assets/manual-llm-calls-D-QSIDi-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1b47d-djva2Oi5ufOE0s8S9jVVGFR3MrQ"',
    "mtime": "2026-11-30T17:18:51.951Z",
    "size": 111741,
    "path": "../public/assets/manual-llm-calls-D-QSIDi-.js"
  },
  "/assets/mixedbread-TBJmV3co-Cb4NzAHE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2e8c-/7/EdRywZ0gOXQfFSVRVqLUX3Io"',
    "mtime": "2026-11-30T17:18:51.945Z",
    "size": 11916,
    "path": "../public/assets/mixedbread-TBJmV3co-Cb4NzAHE.js"
  },
  "/assets/models-and-providers-B-c5Goi-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"dbc9-leBhNh3CRHCzpjHBuOlNh//YZp8"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 56265,
    "path": "../public/assets/models-and-providers-B-c5Goi-.js"
  },
  "/assets/orama-cloud-cgTJNLo0-DBUE9Kgv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"49f-oZc+kgaXalCxdPWqFUEcdtqW26c"',
    "mtime": "2026-11-30T17:18:51.945Z",
    "size": 1183,
    "path": "../public/assets/orama-cloud-cgTJNLo0-DBUE9Kgv.js"
  },
  "/assets/orama-cloud-legacy-Caf8mcU9-CVw_9czd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"460-sUQqITF2QgpuLyEz+AEcAW5yQvE"',
    "mtime": "2026-11-30T17:18:51.949Z",
    "size": 1120,
    "path": "../public/assets/orama-cloud-legacy-Caf8mcU9-CVw_9czd.js"
  },
  "/assets/parse-CWnWbFzN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"eb55-ZBoU3RRomg20NIdpe4XBpVYMdIw"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 60245,
    "path": "../public/assets/parse-CWnWbFzN.js"
  },
  "/assets/parse-DVoy0OX7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"86c5-q5TIFIo/eaHV/7Fd9rm0CtBsbrY"',
    "mtime": "2026-11-30T17:18:51.953Z",
    "size": 34501,
    "path": "../public/assets/parse-DVoy0OX7.js"
  },
  "/assets/php-Bb8abnAN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"19cbf-c452pJBzpqx7GdNeeejWA94VZws"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 105663,
    "path": "../public/assets/php-Bb8abnAN.js"
  },
  "/assets/pipeline-Sp7JpI12.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"36f2-S10bVqXyg9Ji48byqGZ/nb5Yask"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 14066,
    "path": "../public/assets/pipeline-Sp7JpI12.js"
  },
  "/assets/pipelines-3Zf5ZAPH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"91a3-1ktn7UJyc1AuVM9/lcYd0++Mf/c"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 37283,
    "path": "../public/assets/pipelines-3Zf5ZAPH.js"
  },
  "/assets/process-directory-KyOCNQKc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"c5e2-eAos8a4+htHjCe4NoecQOIoso5M"',
    "mtime": "2026-11-30T17:18:51.954Z",
    "size": 50658,
    "path": "../public/assets/process-directory-KyOCNQKc.js"
  },
  "/assets/quickstart-9aVj1FiD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"6334-mPXVgznhRlzDqR7elS7ktc2umsc"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 25396,
    "path": "../public/assets/quickstart-9aVj1FiD.js"
  },
  "/assets/remove-undefined-B_oBVupY-oajMeTFk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"d7-wlj5j7tDxBiCdXw6SHXSAKXRq3w"',
    "mtime": "2026-11-30T17:18:51.949Z",
    "size": 215,
    "path": "../public/assets/remove-undefined-B_oBVupY-oajMeTFk.js"
  },
  "/assets/search-default-DeYk2QU9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3b1-ARq/vi49ApuyJrTDCO5YxVKg3O8"',
    "mtime": "2026-11-30T17:18:51.945Z",
    "size": 945,
    "path": "../public/assets/search-default-DeYk2QU9.js"
  },
  "/assets/static-BUXJwBmr-E6Z2P6vc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3131-xqS9newYdMbddZCpL3LMw57++xo"',
    "mtime": "2026-11-30T17:18:51.949Z",
    "size": 12593,
    "path": "../public/assets/static-BUXJwBmr-E6Z2P6vc.js"
  },
  "/assets/strategies-SexXqCku.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1b95f-RIKq/np88py74xq7Xk2G4jOZ58I"',
    "mtime": "2026-11-30T17:18:51.955Z",
    "size": 112991,
    "path": "../public/assets/strategies-SexXqCku.js"
  },
  "/assets/unstract-B3OXNlQP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"b065-/sJHE4CJqljAdp51f4Hv2VogqtA"',
    "mtime": "2026-11-30T17:18:51.951Z",
    "size": 45157,
    "path": "../public/assets/unstract-B3OXNlQP.js"
  },
  "/assets/usage-D7ITOotr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"8fdd-6CnAA449a1wK1AU2zU7soZAptfQ"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 36829,
    "path": "../public/assets/usage-D7ITOotr.js"
  },
  "/assets/utils-DmnzuZpl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4207-nO4f3M2c9exnwS5sf77lPpjaq4w"',
    "mtime": "2026-11-30T17:18:51.952Z",
    "size": 16903,
    "path": "../public/assets/utils-DmnzuZpl.js"
  },
  "/assets/validation-Dy3Y1jTI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"6a9f-AjUFWbK+69RQS1uWgJtTydt8pmc"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 27295,
    "path": "../public/assets/validation-Dy3Y1jTI.js"
  },
  "/assets/verify-C-kh9Wuo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2721-mOXgYRsEvyfrAUJv5Mb4m+UTm0c"',
    "mtime": "2026-11-30T17:18:51.952Z",
    "size": 10017,
    "path": "../public/assets/verify-C-kh9Wuo.js"
  },
  "/assets/watch-folder-Dr0S-b4j.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"10743-z4y5NPCUwSbXtCOdw4ZWKgSNaGI"',
    "mtime": "2026-11-30T17:18:51.954Z",
    "size": 67395,
    "path": "../public/assets/watch-folder-Dr0S-b4j.js"
  },
  "/assets/what-is-an-extraction-agent-C3U5TbRV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3cac-Nz0CSBPCrLQZvu/kZlrGEL0UlmU"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 15532,
    "path": "../public/assets/what-is-an-extraction-agent-C3U5TbRV.js"
  },
  "/assets/what-is-structured-data-extraction-Dc6RhhaT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2927-9DFZou8wXzEryg9QoH9AxdEu5+0"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 10535,
    "path": "../public/assets/what-is-structured-data-extraction-Dc6RhhaT.js"
  },
  "/assets/why-pdf-to-markdown-fails-CgLZsxXM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a658-2xIlKRH7p3iOoCiN/t6lU/VA7CY"',
    "mtime": "2026-11-30T17:18:51.951Z",
    "size": 42584,
    "path": "../public/assets/why-pdf-to-markdown-fails-CgLZsxXM.js"
  },
  "/assets/main-COOlDAnL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e3d05-R3syVkfmqoqMRgMuXJIB48WdkNU"',
    "mtime": "2026-11-30T17:18:51.956Z",
    "size": 933125,
    "path": "../public/assets/main-COOlDAnL.js"
  },
  "/struktur-icon.png": {
    "type": "image/png",
    "etag": '"59e52d-i3OIEgfdU5bFxZuRkSWc5QF3I3U"',
    "mtime": "2026-11-30T17:18:51.398Z",
    "size": 5891373,
    "path": "../public/struktur-icon.png"
  }
};
function readAsset(id) {
  const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
  return promises.readFile(resolve(serverDir, assets[id].path));
}
const publicAssetBases = {};
function isPublicAssetURL(id = "") {
  if (assets[id]) {
    return true;
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) {
      return true;
    }
  }
  return false;
}
function getAsset(id) {
  return assets[id];
}
const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = {
  gzip: ".gz",
  br: ".br"
};
const _fVHDlI = defineHandler((event) => {
  if (event.req.method && !METHODS.has(event.req.method)) {
    return;
  }
  let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
  let asset;
  const encodingHeader = event.req.headers.get("accept-encoding") || "";
  const encodings = [...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
  if (encodings.length > 1) {
    event.res.headers.append("Vary", "Accept-Encoding");
  }
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      event.res.headers.delete("Cache-Control");
      throw new HTTPError({ status: 404 });
    }
    return;
  }
  const ifNotMatch = event.req.headers.get("if-none-match") === asset.etag;
  if (ifNotMatch) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  const ifModifiedSinceH = event.req.headers.get("if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    event.res.status = 304;
    event.res.statusText = "Not Modified";
    return "";
  }
  if (asset.type) {
    event.res.headers.set("Content-Type", asset.type);
  }
  if (asset.etag && !event.res.headers.has("ETag")) {
    event.res.headers.set("ETag", asset.etag);
  }
  if (asset.mtime && !event.res.headers.has("Last-Modified")) {
    event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !event.res.headers.has("Content-Encoding")) {
    event.res.headers.set("Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !event.res.headers.has("Content-Length")) {
    event.res.headers.set("Content-Length", asset.size.toString());
  }
  return readAsset(id);
});
const findRouteRules = /* @__PURE__ */ (() => {
  const $0 = [{ name: "headers", route: "/assets/**", handler: headers, options: { "cache-control": "public, max-age=31536000, immutable" } }];
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
    let s = p.split("/");
    s.length - 1;
    if (s[1] === "assets") {
      r.unshift({ data: $0, params: { "_": s.slice(2).join("/") } });
    }
    return r;
  };
})();
const _lazy_pNOGbo = defineLazyEventHandler(() => Promise.resolve().then(function() {
  return ssrRenderer$1;
}));
const findRoute = /* @__PURE__ */ (() => {
  const data = { route: "/**", handler: _lazy_pNOGbo };
  return ((_m, p) => {
    return { data, params: { "_": p.slice(1) } };
  });
})();
const globalMiddleware = [
  toEventHandler(_fVHDlI)
].filter(Boolean);
const APP_ID = "default";
function useNitroApp() {
  let instance = useNitroApp._instance;
  if (instance) {
    return instance;
  }
  instance = useNitroApp._instance = createNitroApp();
  globalThis.__nitro__ = globalThis.__nitro__ || {};
  globalThis.__nitro__[APP_ID] = instance;
  return instance;
}
function createNitroApp() {
  const hooks = void 0;
  const captureError = (error, errorCtx) => {
    if (errorCtx?.event) {
      const errors = errorCtx.event.req.context?.nitro?.errors;
      if (errors) {
        errors.push({
          error,
          context: errorCtx
        });
      }
    }
  };
  const h3App = createH3App({ onError(error, event) {
    return errorHandler(error, event);
  } });
  let appHandler = (req) => {
    req.context ||= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    return h3App.fetch(req);
  };
  const app = {
    fetch: appHandler,
    h3: h3App,
    hooks,
    captureError
  };
  return app;
}
function createH3App(config) {
  const h3App = new H3Core(config);
  h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
  h3App["~middleware"].push(...globalMiddleware);
  {
    h3App["~getMiddleware"] = (event, route) => {
      const pathname = event.url.pathname;
      const method = event.req.method;
      const middleware = [];
      {
        const routeRules = getRouteRules(method, pathname);
        event.context.routeRules = routeRules?.routeRules;
        if (routeRules?.routeRuleMiddleware.length) {
          middleware.push(...routeRules.routeRuleMiddleware);
        }
      }
      middleware.push(...h3App["~middleware"]);
      if (route?.data?.middleware?.length) {
        middleware.push(...route.data.middleware);
      }
      return middleware;
    };
  }
  return h3App;
}
function getRouteRules(method, pathname) {
  const m = findRouteRules(method, pathname);
  if (!m?.length) {
    return { routeRuleMiddleware: [] };
  }
  const routeRules = {};
  for (const layer of m) {
    for (const rule of layer.data) {
      const currentRule = routeRules[rule.name];
      if (currentRule) {
        if (rule.options === false) {
          delete routeRules[rule.name];
          continue;
        }
        if (typeof currentRule.options === "object" && typeof rule.options === "object") {
          currentRule.options = {
            ...currentRule.options,
            ...rule.options
          };
        } else {
          currentRule.options = rule.options;
        }
        currentRule.route = rule.route;
        currentRule.params = {
          ...currentRule.params,
          ...layer.params
        };
      } else if (rule.options !== false) {
        routeRules[rule.name] = {
          ...rule,
          params: layer.params
        };
      }
    }
  }
  const middleware = [];
  for (const rule of Object.values(routeRules)) {
    if (rule.options === false || !rule.handler) {
      continue;
    }
    middleware.push(rule.handler(rule));
  }
  return {
    routeRules,
    routeRuleMiddleware: middleware
  };
}
function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
  process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
  process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
const port = Number.parseInt(process.env.NITRO_PORT || process.env.PORT || "") || 3e3;
const host = process.env.NITRO_HOST || process.env.HOST;
const cert = process.env.NITRO_SSL_CERT;
const key = process.env.NITRO_SSL_KEY;
const nitroApp = useNitroApp();
serve({
  port,
  hostname: host,
  tls: cert && key ? {
    cert,
    key
  } : void 0,
  fetch: nitroApp.fetch
});
trapUnhandledErrors();
const nodeServer = {};
function fetchViteEnv(viteEnvName, input, init) {
  const envs = globalThis.__nitro_vite_envs__ || {};
  const viteEnv = envs[viteEnvName];
  if (!viteEnv) {
    throw HTTPError.status(404);
  }
  return Promise.resolve(viteEnv.fetch(toRequest(input, init)));
}
function ssrRenderer({ req }) {
  return fetchViteEnv("ssr", req);
}
const ssrRenderer$1 = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  default: ssrRenderer
});
export {
  nodeServer as default
};
