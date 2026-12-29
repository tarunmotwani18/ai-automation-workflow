# Your office lunch proposal in 60 seconds

**[Open the live page in English](https://tarunmotwani18.github.io/lunch-proposal/?lang=en)** · [Auf Deutsch öffnen](https://tarunmotwani18.github.io/lunch-proposal/)

![The page: opening, bowl coming apart, questions and finished proposal](preview.jpg)

An office manager answers four questions and gets a finished lunch proposal to forward to the management. The company gets a new lead and a task for sales.

> Demo for a case study by Tarun Motwani. Not an official Bella&Bona page.

## How it works

```mermaid
flowchart LR
  A[Four questions] --> B[Monthly cost]
  B --> C[Name, company, email, role]
  C --> D[Finished proposal: email or PDF]
  C --> E[Google Sheet: lead with score]
  E --> F[Task for sales, always]
  E --> G{Email allowed?}
  G -- yes, test address --> H[Email is sent]
  G -- otherwise --> I[Draft or no email]
  E --> J{AI call allowed?}
  J -- yes --> K[A person starts the simulated call]
```

## Try it

1. Open the page and choose the office days. The bowl fills up and the cost changes.
2. Create the proposal with a made-up company. For a real email, use an @bellabona.com address and tick the email box.
3. Copy the proposal as an email or save it as a PDF.

The new lead and the task appear in a private Google Sheet, which is shown in the demo video.

## How the cost is calculated

People × share who join × office days a month (at most 15 per person) × company share per meal.

- Company share: €3.10 or €7.80 per meal, based on the German tax values for 2027
- Meal price: €7.90 to €10.40
- Starting value: 25% join on an office day. This is an estimate from public numbers, and visitors can change it.

This is for orientation and is not tax advice.

## Good to know

- Emails go only to test addresses. Nobody is called automatically.
- No cookies and no analytics. Search engines are asked not to list the page.
- Entries are deleted after the selection process.
- Office lunch in Nuremberg is shown as planned, not as an existing offer.
- The German text still needs a check by a fluent speaker.

## Built with

One HTML file, three.js for the 3D bowl, Google Apps Script and Google Sheets. Built with the help of Claude, checked with Gemini and Muse.
