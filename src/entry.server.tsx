import { PassThrough } from "node:stream";
import type { AppLoadContext, EntryContext } from "react-router";
import { createReadableStreamFromReadable } from "@react-router/node";
import { ServerRouter } from "react-router";
import { renderToPipeableStream } from "react-dom/server";

export default function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  routerContext: EntryContext,
  _loadContext: AppLoadContext
) {
  // 1. PUT THE CHECK HERE (TOP LEVEL)
  const url = new URL(request.url);
  if (url.pathname.includes(".well-known") || url.pathname.endsWith("favicon.ico")) {
    return new Response(null, { status: 404 });
  }

  // 2. CONTINUE WITH REACT RENDERING
  return new Promise((resolve, reject) => {
    const { pipe, abort } = renderToPipeableStream(
      <ServerRouter context={routerContext} url={request.url} />,
      {
        onAllReady() {
          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          resolve(new Response(stream, {
            headers: responseHeaders,
            status: responseStatusCode,
          }));
          pipe(body);
        },
        onShellError(error: unknown) { reject(error); },
        onError(error: unknown) {
          console.error(error);
          responseStatusCode = 500;
        },
      }
    );
    setTimeout(abort, 5000);
  });
}

