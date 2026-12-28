---
title: "How I built this site"
date: 2026-12-27
tags: [Programming]
cover: /img/how-i-built-this-site.jpg
draft: false
---

During an internship, someone mentioned my website.
At the time, it was very basic HTML, no CSS.
A very brief page just for the sake of having one.
I assumed, incorrectly, that no one would really look at it.
Thus, here we are with a full-fledged nice looking website.
If you have a website, spend some effort on it.
Surprisingly, people might actually visit it.

I built this website using [Hugo](https://gohugo.io/) and the [Dream theme](https://hugo-theme-dream.g1en.site/) in Zen mode.
What's convenient about Hugo is that it takes Markdown files and converts them directly into HTML.
It also has lots of features just baked in.[^source]

[^source]: For example, this footnote, with a return link automatically added.

## Making the Website

Hugo takes my Markdown and converts it into HTML.
The website's source code is stored on on GitHub.
When I push to GitHub, GitHub Actions builds the site and GitHub Pages publishes it.

```mermaid {zoom="true"}
flowchart TD
    edit[Edit Markdown] --> preview[Preview locally]
    preview --> ready{Ready to publish?}
    ready -->|No| edit
    ready -->|Yes| push[Push to GitHub]
    push --> build[GitHub Actions runs Hugo]
    build --> live[GitHub Pages publishes the site]
```

Markdown makes it easy to add components like this chart.
This is a [Mermaid diagram](https://mermaid.js.org/) which is created by writing Markdown.

## Nice Features

As I mentioned, using Hugo with Dream allows you to easily format the page using built-in features.

For example, MathJax allows us to write equations.

```math
Some of these, like \(x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\), may be written directly within the text.
```

This includes multiline equations.

```math
\[
\begin{aligned}
x^2 - 5x + 6 &= 0 \\
x &= \frac{5 \pm \sqrt{25 - 24}}{2} \\
  &= \frac{5 \pm 1}{2}
\end{aligned}
\]
```

You can have question/answer elements.

{{< reveal "What are the answers to the equation?" >}}
2 and 3.
{{< /reveal >}}

### Formatting

Basic Markdown formatting like  **bold**, *italics*, ***both***, `inline code`, or ==highlighting== phrases all work.
Even more complicated formatting like H~2~O and x^2^ works natively without MathJax.

### Callouts

> [!NOTE]
> It also supports these callout boxes.

> [!TIP]
> This is just another Markdown Element.

> [!IMPORTANT]
> It's just a quote with a callout tag

> [!WARNING]
> These look much better than plain HTML

> [!CAUTION]
> and can be created easily.

> There are also regular quotes without the title.

## One More Thing

There's a lot more, including some custom extensions I've added.
Try [opening my homepage with some words highlighted](/?highlight=Datalog).
I added this to make searching a bit better.

Overall, getting Hugo with Dream set up is quite simple, and if you are looking to create a website like this, I would recommend it.
