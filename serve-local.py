#!/usr/bin/env python3
"""Local dev server with clean URLs (mirrors vercel.json rewrites)."""
from http.server import HTTPServer, SimpleHTTPRequestHandler
import os

PORT = 3000
REWRITES = {
    "/our-partners": "/our-partners.html",
    "/security": "/security.html",
    "/savings-calculator": "/savings-calculator.html",
    "/privacy-policy": "/privacy-policy.html",
    "/governance": "/governance.html",
    "/blog": "/blog.html",
    "/blog-new-world": "/blog-new-world.html",
    "/blog-open-all-day": "/blog-open-all-day.html",
    "/case-studies": "/case-studies.html",
    "/case-study-swanscombe": "/case-study-swanscombe.html",
    "/case-study-langton": "/case-study-langton.html",
    "/cookie-policy": "/cookie-policy.html",
    "/acceptable-use-policy": "/acceptable-use-policy.html",
    "/modern-slavery-statement": "/modern-slavery-statement.html",
    "/carbon-reduction-plan": "/carbon-reduction-plan.html",
    "/style-guide": "/style-guide.html",
    "/401": "/401.html",
    "/404": "/404.html",
}


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path, _, query = self.path.partition("?")
        rewritten = REWRITES.get(path.rstrip("/") or "/")
        if rewritten:
            self.path = rewritten + ("?" + query if query else "")
        return super().do_GET()


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    server = HTTPServer(("127.0.0.1", PORT), Handler)
    print(f"Serving GP-Triage-Website-2 at http://127.0.0.1:{PORT}/")
    server.serve_forever()
