---
# A post. For one written here, start a page bundle so it can hold images and its own CSS:
#   npx hugo new -s site articles/<slug>/index.md
# For one published elsewhere (Medium), a single file is enough: articles/<slug>.md with `link` set
# and the `build` block uncommented, so it's listed but never gets a page of its own.
#
# Fields:
#   title, date, description   description is the excerpt on cards and the lede on the post
#   tags                       shown as chips
#   link                       the post's URL elsewhere; cards open it in a new tab
#   hero                       an image behind the title, fading into the page: a file in the
#                              bundle (cover.jpg) or a path such as /media/articles/cover.jpg
#   theme                      applies src/css/themes/<theme>.css, as on the experience pages
#   font                       a Google Fonts family spec to load, such as "Fraunces:opsz,wght@9..144,400;9..144,700"
#
# In the body:
#   images       ![alt](photo.jpg) from the bundle, or {{< figure src="photo.jpg" caption="..." >}}
#   video        {{< youtube ID >}}, {{< vimeo ID >}}, or {{< video src="clip.mp4" caption="..." >}}
#   code         ```go {title="main.go" hl_lines=[3]}
#   diagrams     {{< diagram src="architecture.svg" caption="..." >}}: an SVG drawn with the dg-*
#                classes (see content/articles/sample-post/architecture.svg) so it takes the page's colours
#   art          a style.css beside index.md is inlined after the site's CSS; scope it with
#                [data-post="<slug>"]. Raw HTML is allowed in the body.
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
description: ""
tags: []
# hero: cover.jpg
draft: true
# link: https://medium.com/...
# build:
#   render: never
---
