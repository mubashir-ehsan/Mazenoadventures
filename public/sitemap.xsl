<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9"
  exclude-result-prefixes="sm">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>Sitemap | Mazano Adventures</title>
        <style>
          :root { color-scheme: light dark; }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            line-height: 1.55;
            color: #1c2530;
            background: #f5f7fa;
          }
          .wrap { max-width: 980px; margin: 0 auto; padding: 40px 20px 64px; }
          header {
            background: linear-gradient(135deg, #0b1118, #1d3550);
            color: #fff;
            border-radius: 16px;
            padding: 32px;
            margin-bottom: 28px;
          }
          h1 { margin: 0 0 8px; font-size: 30px; letter-spacing: -0.02em; }
          header p { margin: 0; color: #c9d6e4; }
          .summary {
            display: flex; flex-wrap: wrap; gap: 16px;
            margin-bottom: 20px;
          }
          .stat {
            background: #fff; border: 1px solid #e2e8f0; border-radius: 12px;
            padding: 14px 20px; flex: 1 1 180px;
          }
          .stat strong { display: block; font-size: 24px; color: #0b1118; }
          .stat span { font-size: 13px; color: #64748b; }
          table {
            width: 100%; border-collapse: collapse; background: #fff;
            border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;
          }
          th, td { padding: 12px 16px; text-align: left; border-bottom: 1px solid #edf1f5; font-size: 14px; }
          th { background: #f8fafc; color: #475569; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; }
          tr:last-child td { border-bottom: 0; }
          tr:hover td { background: #fafcff; }
          a { color: #0b6bb5; text-decoration: none; word-break: break-all; }
          a:hover { text-decoration: underline; }
          .tag {
            display: inline-block; padding: 2px 9px; border-radius: 999px;
            background: #eaf4fb; color: #0b6bb5; font-size: 12px; font-weight: 600;
          }
          .muted { color: #64748b; }
          footer { margin-top: 24px; color: #64748b; font-size: 13px; }
          @media (prefers-color-scheme: dark) {
            body { background: #0b1118; color: #e6edf5; }
            .stat, table { background: #121c27; border-color: #253449; }
            th { background: #16212e; color: #9fb3c8; }
            td, th { border-color: #1f2c3b; }
            .stat strong { color: #fff; }
            .tag { background: #16324a; color: #8fd0ff; }
            a { color: #8fd0ff; }
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <header>
            <h1>Mazano Adventures — Sitemap</h1>
            <p>All public pages, grouped for people and search engines alike.</p>
          </header>

          <div class="summary">
            <div class="stat"><strong><xsl:value-of select="count(sm:urlset/sm:url)"/></strong><span>Total URLs</span></div>
            <div class="stat"><strong>https://www.mazenoadventures.com</strong><span>Official website</span></div>
            <div class="stat"><strong>XML</strong><span>Machine-readable format</span></div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Page URL</th>
                <th>Last modified</th>
                <th>Change frequency</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sm:urlset/sm:url">
                <tr>
                  <td><a href="{sm:loc}"><xsl:value-of select="sm:loc"/></a></td>
                  <td class="muted"><xsl:value-of select="sm:lastmod"/></td>
                  <td><span class="tag"><xsl:value-of select="sm:changefreq"/></span></td>
                  <td><xsl:value-of select="sm:priority"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>

          <footer>
            This file is a standard XML sitemap. The styling above is only for browsers — search engines read the raw XML.
          </footer>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
