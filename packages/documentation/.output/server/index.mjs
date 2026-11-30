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
    "mtime": "2026-11-30T15:40:24.888Z",
    "size": 11,
    "path": "../public/CNAME"
  },
  "/robots.txt": {
    "type": "text/plain; charset=utf-8",
    "etag": '"54-27YkLnzMRlD02mdrFv6Zn4DzW6g"',
    "mtime": "2026-11-30T15:40:24.890Z",
    "size": 84,
    "path": "../public/robots.txt"
  },
  "/sitemap.xml": {
    "type": "application/xml",
    "etag": '"1717-3QbcGIPhEBJKyawqK9luwqYu7OI"',
    "mtime": "2026-11-30T15:40:24.891Z",
    "size": 5911,
    "path": "../public/sitemap.xml"
  },
  "/og.webp": {
    "type": "image/webp",
    "etag": '"12188-ykRjcBdmG+pYeqTXC7Po00GnnmM"',
    "mtime": "2026-11-30T15:40:24.889Z",
    "size": 74120,
    "path": "../public/og.webp"
  },
  "/assets/_-QO-rKs5w.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"19a-TWyluO2G5iTg1neUyLzS9enxzqM"',
    "mtime": "2026-11-30T15:40:26.050Z",
    "size": 410,
    "path": "../public/assets/_-QO-rKs5w.js"
  },
  "/assets/_-cvqzPwqI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"19a-ojPRGI9XqmxILZV7VDSLdY1aDRQ"',
    "mtime": "2026-11-30T15:40:26.050Z",
    "size": 410,
    "path": "../public/assets/_-cvqzPwqI.js"
  },
  "/struktur-icon-empty.webp": {
    "type": "image/webp",
    "etag": '"143c8-eF6w2WrlPD1r3NQAPJ9VTFEYfqs"',
    "mtime": "2026-11-30T15:40:24.892Z",
    "size": 82888,
    "path": "../public/struktur-icon-empty.webp"
  },
  "/assets/_-nqIcObFr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"19d-TnaNLlrRSjvhvTO3UeiYsslO8r0"',
    "mtime": "2026-11-30T15:40:26.054Z",
    "size": 413,
    "path": "../public/assets/_-nqIcObFr.js"
  },
  "/assets/agent-vs-simple-vs-parallel-B_VhpV6O.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"11919-izv/jBJLM6Tr2x2r2v0folAKZ5c"',
    "mtime": "2026-11-30T15:40:26.056Z",
    "size": 71961,
    "path": "../public/assets/agent-vs-simple-vs-parallel-B_VhpV6O.js"
  },
  "/assets/algolia-CfKKhsrI-BHx4MT2D.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2fe-DdUnXx737nfWv0jELoyHbLGAJQo"',
    "mtime": "2026-11-30T15:40:26.053Z",
    "size": 766,
    "path": "../public/assets/algolia-CfKKhsrI-BHx4MT2D.js"
  },
  "/assets/artifact-format-42V2ijF6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"10ca4-RvBxrNojsksOxJdtKSs2QoSHl20"',
    "mtime": "2026-11-30T15:40:26.067Z",
    "size": 68772,
    "path": "../public/assets/artifact-format-42V2ijF6.js"
  },
  "/assets/chunking-validation-retries-znMcrRfJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"11fee-pLk3TKn0Su+qBg+z/Fc4uqUCd0Q"',
    "mtime": "2026-11-30T15:40:26.056Z",
    "size": 73710,
    "path": "../public/assets/chunking-validation-retries-znMcrRfJ.js"
  },
  "/assets/chunking-xO4mdPUW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3e42-KrLnHylAQ1shAzfkUmtCD5u0b9s"',
    "mtime": "2026-11-30T15:40:26.063Z",
    "size": 15938,
    "path": "../public/assets/chunking-xO4mdPUW.js"
  },
  "/assets/building-autonomous-extraction-agent-B09MXgum.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"d1d2-QACkz+ruNGLjayNoQzf6AXVBXD0"',
    "mtime": "2026-11-30T15:40:26.056Z",
    "size": 53714,
    "path": "../public/assets/building-autonomous-extraction-agent-B09MXgum.js"
  },
  "/assets/config-LRlBE9gw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"10030-1dPpLeLWdhCUbnRWIW2puaUic/Y"',
    "mtime": "2026-11-30T15:40:26.058Z",
    "size": 65584,
    "path": "../public/assets/config-LRlBE9gw.js"
  },
  "/assets/docker-tlasB_MT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9e6a-Mkt7/YAPIbmxIserEwnvjZYreoo"',
    "mtime": "2026-11-30T15:40:26.058Z",
    "size": 40554,
    "path": "../public/assets/docker-tlasB_MT.js"
  },
  "/assets/document-parsing-CXm68yto.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"20ad9-OeUJc8p+TPyS7ZjDj7bM82f/+DA"',
    "mtime": "2026-11-30T15:40:26.063Z",
    "size": 133849,
    "path": "../public/assets/document-parsing-CXm68yto.js"
  },
  "/assets/events-8huqat6F.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a9a1-cxppMCjJ0frL7yOPA5tNTXDgL2Y"',
    "mtime": "2026-11-30T15:40:26.064Z",
    "size": 43425,
    "path": "../public/assets/events-8huqat6F.js"
  },
  "/assets/enrich-records-_iuCeKLB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"9d48-n9QGYKQ2X5dtQNx7q+q5WCs3Q9E"',
    "mtime": "2026-11-30T15:40:26.059Z",
    "size": 40264,
    "path": "../public/assets/enrich-records-_iuCeKLB.js"
  },
  "/assets/extract-CDVxCJOY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4169-5jlasB02ODHcHsqRtyltZNJLvE4"',
    "mtime": "2026-11-30T15:40:26.064Z",
    "size": 16745,
    "path": "../public/assets/extract-CDVxCJOY.js"
  },
  "/assets/extract-Dsao_IFV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"103c6-By1CkMpl8uYII4u+4cp8W1FBmqM"',
    "mtime": "2026-11-30T15:40:26.068Z",
    "size": 66502,
    "path": "../public/assets/extract-Dsao_IFV.js"
  },
  "/assets/extract-realestate-DpVL1i1f.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a064-q+HcE6vANLH9opk5zE01EAgKZco"',
    "mtime": "2026-11-30T15:40:26.062Z",
    "size": 41060,
    "path": "../public/assets/extract-realestate-DpVL1i1f.js"
  },
  "/assets/extract-invoice-BU9ju6Zp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"8c87-xegvm7PUXNE1LCl3SWCM/WELDNk"',
    "mtime": "2026-11-30T15:40:26.063Z",
    "size": 35975,
    "path": "../public/assets/extract-invoice-BU9ju6Zp.js"
  },
  "/assets/extracting-invoices-at-scale-CgTlyfu2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"17232-GZ+n6aNb8iLATio9A79lZV1YOIc"',
    "mtime": "2026-11-30T15:40:26.058Z",
    "size": 94770,
    "path": "../public/assets/extracting-invoices-at-scale-CgTlyfu2.js"
  },
  "/assets/fetch-D_OY-eAB-BXhSS5YA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1a0-YxUSDvvrpQzEtggJeyvfGNz+bSc"',
    "mtime": "2026-11-30T15:40:26.054Z",
    "size": 416,
    "path": "../public/assets/fetch-D_OY-eAB-BXhSS5YA.js"
  },
  "/assets/index-BBDxyqzR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"5b96-mcY9R6k4g7k0ni26fbCP0bbVGmc"',
    "mtime": "2026-11-30T15:40:26.054Z",
    "size": 23446,
    "path": "../public/assets/index-BBDxyqzR.js"
  },
  "/assets/fields-DMT8DT5G.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"122c9-09CRx+/jjqzeD42j7/AjilrzT5U"',
    "mtime": "2026-11-30T15:40:26.058Z",
    "size": 74441,
    "path": "../public/assets/fields-DMT8DT5G.js"
  },
  "/assets/index-BCTCf_cm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"41f-vsPiv9u+lsjbj8PcsT6FfJQF3hI"',
    "mtime": "2026-11-30T15:40:26.056Z",
    "size": 1055,
    "path": "../public/assets/index-BCTCf_cm.js"
  },
  "/assets/index-BgtIxUXD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3595-++Bp6bwXopHHMmiip85lJzWWo0s"',
    "mtime": "2026-11-30T15:40:26.068Z",
    "size": 13717,
    "path": "../public/assets/index-BgtIxUXD.js"
  },
  "/assets/index-Bw9YmRti.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"28e1-R/JloFfb5rw/5I8mGXc3eschIU8"',
    "mtime": "2026-11-30T15:40:26.054Z",
    "size": 10465,
    "path": "../public/assets/index-Bw9YmRti.js"
  },
  "/assets/index-BwKprqDy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2af6-TUJFnZTpXXsUvGhB1kpvGi8UEEg"',
    "mtime": "2026-11-30T15:40:26.057Z",
    "size": 10998,
    "path": "../public/assets/index-BwKprqDy.js"
  },
  "/assets/index-CD2YplrD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"df9-3ZjGQrVvcix8+5USiSGP7w8X6BU"',
    "mtime": "2026-11-30T15:40:26.056Z",
    "size": 3577,
    "path": "../public/assets/index-CD2YplrD.js"
  },
  "/assets/index-CqZr-dXM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"92c2-iAoBpXXTdh7zRzI4NY7FnuTBYNA"',
    "mtime": "2026-11-30T15:40:26.064Z",
    "size": 37570,
    "path": "../public/assets/index-CqZr-dXM.js"
  },
  "/assets/index-Cu-NifsH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"81b-YVxxMgb38GiW8oNWPnWCFJJ3cqo"',
    "mtime": "2026-11-30T15:40:26.064Z",
    "size": 2075,
    "path": "../public/assets/index-Cu-NifsH.js"
  },
  "/assets/index-Cx6Qnv1q.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e98-/+3DWX+F0m69iHLX3cUaMM+ZabU"',
    "mtime": "2026-11-30T15:40:26.063Z",
    "size": 3736,
    "path": "../public/assets/index-Cx6Qnv1q.js"
  },
  "/assets/index-DAbeE5nH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"c78-rqGg9ctiwHyUWG0ktdz5hokiKgc"',
    "mtime": "2026-11-30T15:40:26.058Z",
    "size": 3192,
    "path": "../public/assets/index-DAbeE5nH.js"
  },
  "/assets/index-DiKJGApb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"d01-Jt5cu9tafr4aEpiLER27usgnFFI"',
    "mtime": "2026-11-30T15:40:26.062Z",
    "size": 3329,
    "path": "../public/assets/index-DiKJGApb.js"
  },
  "/assets/installation-CczmCVCj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"61f9-PQ7jP58r2gwTfGL8+TGGCAdv04E"',
    "mtime": "2026-11-30T15:40:26.058Z",
    "size": 25081,
    "path": "../public/assets/installation-CczmCVCj.js"
  },
  "/assets/installation-DzGo0h2b.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"95af-T0jEVxIRT3JayTvjav/dX3mZqWA"',
    "mtime": "2026-11-30T15:40:26.065Z",
    "size": 38319,
    "path": "../public/assets/installation-DzGo0h2b.js"
  },
  "/assets/installation-zbpOKrwX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"24ed-9/eXU7X1uI4+KWPzi4MJUlBL2lo"',
    "mtime": "2026-11-30T15:40:26.065Z",
    "size": 9453,
    "path": "../public/assets/installation-zbpOKrwX.js"
  },
  "/assets/instructor-aCcqnlDs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e9d6-CuoPxQ3HpG2UtZiNG4uNjSWd104"',
    "mtime": "2026-11-30T15:40:26.057Z",
    "size": 59862,
    "path": "../public/assets/instructor-aCcqnlDs.js"
  },
  "/assets/llamaindex-uWcHfDVg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"753a-0cX+h/CP8VQmG/vR7iDpCW0lq1Y"',
    "mtime": "2026-11-30T15:40:26.057Z",
    "size": 30010,
    "path": "../public/assets/llamaindex-uWcHfDVg.js"
  },
  "/assets/main-Dz2EFaUk.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"14c20-5S2y9n56cG0DRUIRUpDTV8pF+TI"',
    "mtime": "2026-11-30T15:40:26.049Z",
    "size": 85024,
    "path": "../public/assets/main-Dz2EFaUk.css"
  },
  "/assets/manual-llm-calls-pRJBhVJD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1b47d-H6M+M4N1lqR76+DA4SkvkqItc2o"',
    "mtime": "2026-11-30T15:40:26.057Z",
    "size": 111741,
    "path": "../public/assets/manual-llm-calls-pRJBhVJD.js"
  },
  "/assets/mixedbread-TBJmV3co-Cb4NzAHE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2e8c-/7/EdRywZ0gOXQfFSVRVqLUX3Io"',
    "mtime": "2026-11-30T15:40:26.055Z",
    "size": 11916,
    "path": "../public/assets/mixedbread-TBJmV3co-Cb4NzAHE.js"
  },
  "/assets/models-and-providers-CdXRDQyN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"dbc9-KAaeLwiXEpzWiIOENDcXH3xfo0M"',
    "mtime": "2026-11-30T15:40:26.063Z",
    "size": 56265,
    "path": "../public/assets/models-and-providers-CdXRDQyN.js"
  },
  "/assets/orama-cloud-cgTJNLo0-DVLTWQKl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"49f-SIf500j7IBcFZYv4ANpGKctCBQ0"',
    "mtime": "2026-11-30T15:40:26.054Z",
    "size": 1183,
    "path": "../public/assets/orama-cloud-cgTJNLo0-DVLTWQKl.js"
  },
  "/assets/orama-cloud-legacy-Caf8mcU9-qyrzj_83.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"460-rlOZybC4myoxkObbM2mUYnbv9So"',
    "mtime": "2026-11-30T15:40:26.054Z",
    "size": 1120,
    "path": "../public/assets/orama-cloud-legacy-Caf8mcU9-qyrzj_83.js"
  },
  "/assets/parse-Dh9vqFh0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"86c5-QD/Nc+OGdggfvpbEdOG5axEvVc4"',
    "mtime": "2026-11-30T15:40:26.058Z",
    "size": 34501,
    "path": "../public/assets/parse-Dh9vqFh0.js"
  },
  "/assets/parse-Dz0Evz9G.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"eb55-6waQ2Y6lFR++tRf1Qple1qU8hXs"',
    "mtime": "2026-11-30T15:40:26.065Z",
    "size": 60245,
    "path": "../public/assets/parse-Dz0Evz9G.js"
  },
  "/assets/php-CdH4fTV0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"19cbf-rA521T0btUyQUH5G8sJ5HEZ/DVg"',
    "mtime": "2026-11-30T15:40:26.065Z",
    "size": 105663,
    "path": "../public/assets/php-CdH4fTV0.js"
  },
  "/assets/pipeline-DZrFffmD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"36f2-oTUGmiDck0FNynTjnu/NlU71t4k"',
    "mtime": "2026-11-30T15:40:26.064Z",
    "size": 14066,
    "path": "../public/assets/pipeline-DZrFffmD.js"
  },
  "/assets/pipelines-BQqDg-ng.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"91a3-bJTlH+KKUYrSJMHbfW4g/649tHk"',
    "mtime": "2026-11-30T15:40:26.063Z",
    "size": 37283,
    "path": "../public/assets/pipelines-BQqDg-ng.js"
  },
  "/assets/process-directory-BIN8yTzV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"c5e2-25HRlszVefypnuj4m0Tsck7ONXw"',
    "mtime": "2026-11-30T15:40:26.062Z",
    "size": 50658,
    "path": "../public/assets/process-directory-BIN8yTzV.js"
  },
  "/assets/search-default-BH7sbiVq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3b1-3HdgErQ+sVO2ySZJthnT+SQR6Oc"',
    "mtime": "2026-11-30T15:40:26.054Z",
    "size": 945,
    "path": "../public/assets/search-default-BH7sbiVq.js"
  },
  "/assets/static-BUXJwBmr-DYOfW9H8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3131-6aVlabNk4DpT4p1knL60N2cYnxQ"',
    "mtime": "2026-11-30T15:40:26.055Z",
    "size": 12593,
    "path": "../public/assets/static-BUXJwBmr-DYOfW9H8.js"
  },
  "/assets/quickstart-BfL4Qw-6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"6334-HRyWlfk0gc7Li+a8+KHmuMxTZcc"',
    "mtime": "2026-11-30T15:40:26.064Z",
    "size": 25396,
    "path": "../public/assets/quickstart-BfL4Qw-6.js"
  },
  "/assets/unstract-5CYxcnsA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"b065-bSdBv7g9hGyekNQEJsK6pUZbxQo"',
    "mtime": "2026-11-30T15:40:26.058Z",
    "size": 45157,
    "path": "../public/assets/unstract-5CYxcnsA.js"
  },
  "/assets/strategies-R_pGOH8s.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1b92c-7/JcHNfE6qOMrJGC280MnUDR+lE"',
    "mtime": "2026-11-30T15:40:26.064Z",
    "size": 112940,
    "path": "../public/assets/strategies-R_pGOH8s.js"
  },
  "/assets/utils-CnFI8Odb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"4207-7Fhdkf8uIGKoSOC0TT2Ja0shq5I"',
    "mtime": "2026-11-30T15:40:26.058Z",
    "size": 16903,
    "path": "../public/assets/utils-CnFI8Odb.js"
  },
  "/assets/usage-DlsTnbN1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"8fdd-wBH08opseHLb+vSsGTKxpxmr+6Y"',
    "mtime": "2026-11-30T15:40:26.067Z",
    "size": 36829,
    "path": "../public/assets/usage-DlsTnbN1.js"
  },
  "/assets/validation-rNiBVoVx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"6a9f-mwUD+C/9nMNiaqYpI6e+z1AJhxY"',
    "mtime": "2026-11-30T15:40:26.064Z",
    "size": 27295,
    "path": "../public/assets/validation-rNiBVoVx.js"
  },
  "/assets/remove-undefined-B_oBVupY-oajMeTFk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"d7-wlj5j7tDxBiCdXw6SHXSAKXRq3w"',
    "mtime": "2026-11-30T15:40:26.055Z",
    "size": 215,
    "path": "../public/assets/remove-undefined-B_oBVupY-oajMeTFk.js"
  },
  "/assets/verify-Cl1jv6CD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2721-MT8TZcWkRmZdNV4UPnop/j9REDI"',
    "mtime": "2026-11-30T15:40:26.058Z",
    "size": 10017,
    "path": "../public/assets/verify-Cl1jv6CD.js"
  },
  "/assets/what-is-an-extraction-agent-C7jxf7AL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"3cac-+IolqN4B7tMRPZ9RO2QZU938m08"',
    "mtime": "2026-11-30T15:40:26.067Z",
    "size": 15532,
    "path": "../public/assets/what-is-an-extraction-agent-C7jxf7AL.js"
  },
  "/assets/watch-folder-BAsg8DrH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"10743-Ub8v6FWMBdMsZwlRpQgJcxre/AE"',
    "mtime": "2026-11-30T15:40:26.062Z",
    "size": 67395,
    "path": "../public/assets/watch-folder-BAsg8DrH.js"
  },
  "/assets/why-pdf-to-markdown-fails-CsINbDXO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a658-K8sfdzHS9Eg1wObsTkyiwjAQm+A"',
    "mtime": "2026-11-30T15:40:26.058Z",
    "size": 42584,
    "path": "../public/assets/why-pdf-to-markdown-fails-CsINbDXO.js"
  },
  "/assets/what-is-structured-data-extraction-TC4y2yzk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2927-4qLBRd6AFI2a2RU4ct3VeT+Ir4c"',
    "mtime": "2026-11-30T15:40:26.068Z",
    "size": 10535,
    "path": "../public/assets/what-is-structured-data-extraction-TC4y2yzk.js"
  },
  "/assets/main-B-_BKlyX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"e3d05-GllCfOj4bL6J/xNeOhUhIb3gHvA"',
    "mtime": "2026-11-30T15:40:26.073Z",
    "size": 933125,
    "path": "../public/assets/main-B-_BKlyX.js"
  },
  "/struktur-icon.png": {
    "type": "image/png",
    "etag": '"59e52d-i3OIEgfdU5bFxZuRkSWc5QF3I3U"',
    "mtime": "2026-11-30T15:40:24.900Z",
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
