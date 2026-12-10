---
title: "A sample post"
date: 2026-12-10
description: "A sample post showing everything an on-site post can do: images, video, code and its own art direction."
tags: [Meta]
hero: hero.svg
draft: true
font: "Fraunces:opsz,wght@9..144,400;9..144,700"
---

Posts now live here as well as on Medium. This one is a draft, so it only shows with `pnpm preview`. It exists to show off each building block, then you can delete it.

## Images

Drop an image beside `index.md` and reference it by name:

![A green square on a dark background](sketch.svg)

{{< figure src="sketch.svg" alt="The same sketch, with a caption" caption="Or use the `figure` shortcode for a caption." >}}

## Diagrams

Draw an SVG with the `dg-*` classes, drop it beside `index.md`, and it picks up the page's colours, including this post's warmer accent:

{{< diagram src="architecture.svg" caption="An example architecture: requests flow from the reader, through the edge, to a Go API and its stores." >}}

## Video

{{< youtube dQw4w9WgXcQ >}}

## Code

```go {title="redis_test.go" hl_lines=[6]}
package cache

import "testing"

func TestGet(t *testing.T) {
	mock := NewMockRedis() // swap in the fake
	got, err := mock.Get("key")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if got != "value" {
		t.Errorf("got %q, want %q", got, "value")
	}
}
```

Inline code like `go test ./...` gets a quieter treatment.

> Every post can carry its own stylesheet, so each one can look like nothing else on the site.

This post's `style.css` gives it a serif headline and a warmer accent, and `hero: hero.svg` puts the artwork behind the title.
