---
title: Building a morning brief I actually read
description: A Python script that summarises my calendar, email, messages and habits into one Telegram message each morning, and what three versions taught me about keeping it short.
date: 2026-11-06
updated: 2026-12-06
tags: [python, telegram, llm, automation]
---

Each morning at 7 a script sends me a single Telegram message covering the day: calendar events, emails that need action, messages waiting on a reply, and habit status. It took three versions to get from something I skipped to something I read.

## Version 1: include everything

The first version collected every calendar event, unread email, WhatsApp group, GitHub notification and habit, and sent all of it. It was complete, and it was too long to be useful. I stopped reading it within a week.

## Version 2: let a model prioritise

The second version passed the collected data to a language model and asked for the three most important items of the day, plus a split of email into "needs action" and "for information". The prioritisation helped, but the message was still too long to read on a phone without scrolling.

## Version 3: shorter by default

The current version puts only the essentials at the top:

- **Top 3**: chosen by the model
- **Today**: calendar events with times
- **Reply to**: conversations waiting on me
- **Needs you**: emails that require action

Everything else (free blocks, group chats, pull requests, yesterday's summary, tomorrow's preview) goes in one collapsed section. Telegram's HTML mode supports `<blockquote expandable>`, which shows two lines and expands on tap. That change improved readability more than any prompt revision.

## An empty brief after a model upgrade

After switching to a newer model, one morning's brief arrived with section headings and no content. The API returned a successful response with an empty string.

The usage data showed the cause. I had set `max_tokens` to 900. The new model is a reasoning model, and its reasoning tokens count against the same limit. It used the entire budget reasoning and had nothing left for the answer.

The fix was to raise the limit and lower the reasoning effort:

```python
"max_tokens": 6000,
"reasoning": {"effort": "low"},
```

The takeaway: after changing models, check token usage on the first responses, not only the status code.

## Stack

About 400 lines of Python with no framework, most of it formatting. It reads from my calendar, inbox, WhatsApp and habit tracker, and runs on a schedule on the same server as this site.
