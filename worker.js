export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.hostname === 'www.lookanet.app') {
      url.hostname = 'lookanet.app';
      return Response.redirect(url.toString(), 301);
    }
    const target = new URL(url.pathname + url.search, 'https://lookanet-app.pages.dev');
    const resp = await fetch(target.toString(), {
      method: request.method,
      headers: {
        'User-Agent': request.headers.get('User-Agent') || 'Cloudflare-Worker',
        'Accept': request.headers.get('Accept') || '*/*',
        'Accept-Language': request.headers.get('Accept-Language') || 'fa,en;q=0.9'
      },
      redirect: 'follow'
    });
    const newHeaders = new Headers(resp.headers);
    newHeaders.delete('x-robots-tag');
    return new Response(resp.body, {
      status: resp.status,
      statusText: resp.statusText,
      headers: newHeaders
    });
  }
};
