# AI growth engine for B2B lunch leads

**One Google Sheet that finds companies, writes the outreach, makes the ads and catches the leads.**
Type a city, choose who you want to talk to, and the same engine works again without a change in the code.

[![The lead magnet on a computer and a phone](preview.jpg)](https://tarunmotwani18.github.io/lunch-proposal/?lang=en)

### [Open the live page](https://tarunmotwani18.github.io/lunch-proposal/?lang=en) · [Open the Ad Studio](https://tarunmotwani18.github.io/lunch-proposal/studio.html) · [Read the code](code/growth-engine.js)

| 242 | 52 | 35 | 2 |
|:---:|:---:|:---:|:---:|
| companies checked | fit the ideal customer | ads with 18 different ideas | cities tested, without a change in the code |

> Case study demo by Tarun Motwani. This is not an official Bella&Bona project. No company was contacted and no ad was published.

---

## One screen that says what to do next

The engine has a lot of data. So there is one window on top of it that always answers three questions: **What is happening? What is next? Which button do I press?**

![The start screen shows the next action and five steps](images/start-screen.jpg)

Five steps, from choosing a city to following up a lead. New users don't have to understand the sheet behind it. *The companies in the picture are invented.*

## How it fits together

```mermaid
flowchart LR
  S(["Start screen<br/>city and person"]) --> L["1. Find<br/>companies"]
  S --> A["3. Make<br/>ads"]
  L --> O["2. Write<br/>messages"]
  O --> H{"A person<br/>approves"}
  A --> P["4. Catch leads<br/>on a web page"]
  P --> V["AI call<br/>only with consent"]
  H --> G[("Google<br/>Sheet")]
  V --> G
  P --> G
  G ==>|"what to do next, which ads work"| S
  classDef pink fill:#FFABD2,stroke:#00472F,color:#00352A
  classDef green fill:#00472F,stroke:#00472F,color:#FFFFFF
  classDef light fill:#FFF6EC,stroke:#00472F,color:#00352A
  class S,H pink
  class L,O,A,P,V green
  class G light
```

Every result goes back to the start. So the engine knows which ad brought a lead, and the person sees what is next.

## The four builds

### 1. Lead engine

Turns a city into a ranked list of companies.

- Finds company names, then checks size, industry, address, lunch situation and one contact person
- Looks for buying signals, such as hiring, a new office or growth
- Shows the points for every score, and a source for the facts
- Says "unknown" when no source gives an answer. Estimates are marked and never reach the top 10

**Test:** 242 companies checked in Nuremberg, 52 fit the ideal customer. A second run for Hamburg with a finance persona needed two changed cells.

### 2. Outreach engine

- Writes five messages in 15 days for each of the top 10 companies: three emails and two for LinkedIn
- An AI voice agent runs a simulated qualification call. It says that it is an AI, answers objections and books a demo
- The result goes back to the sheet: status, summary and next step
- **Nothing leaves without a click from a person.** "Approve" works only after every message was opened

![Messages can be approved only after they were opened](images/approve-messages.jpg)

*All companies in this picture are invented.*

### 3. Creative engine

One sentence is the brief. The AI writes more ideas than needed, the engine keeps the strongest ones, the quality check reads them, and the Ad Studio turns them into finished files in the browser.

![Twelve of the 35 ads](images/ads.jpg)

- 35 ads, 18 angles, 4 formats: images, carousels, videos and posters
- Every ad in English and German
- Test rules stop weak angles. Winners get new hooks

<table>
<tr>
<td width="28%"><img src="images/match-video.gif" alt="Video ad: It's a match"></td>
<td><img src="images/rejected-ad.jpg" alt="The Ad Studio rejects an ad with false claims"><br><b>The quality check at work.</b> This ad promises "tax-free" lunch and invents customers, so the studio refuses to create it and says why.</td>
</tr>
</table>

### 4. Lead magnet

An office manager answers a few questions and gets the monthly cost and a finished proposal for the boss.

![The bowl opens while you scroll](images/bowl-scroll.gif)

- Saves the lead, gives it a score and creates a task for sales
- Knows which ad the visitor came from
- Separate, optional consent for emails and for an AI call

**Try it:** open the page, use a made-up company and tick the email box. In this demo, real emails go only to test addresses.

## What runs automatically, and what doesn't

| Automatic | Only with a person |
|---|---|
| Find, check and score companies | Approve every message |
| Write drafts in German and English | Start an AI call |
| Check ads for false claims | Decide which ads go live |
| Save leads, create tasks, write the report | Contact any company |

## What went wrong, and what I changed

| What happened | What I learned | What I changed |
|---|---|---|
| I got lost in my own sheet. It had about 18 tabs, and I didn't know what to do next | A working tool is not the same as a usable one | One start screen with five steps. I tested it with the same four tasks: first with the tabs, then with the screen |
| The AI wrote correct but boring ads, such as "Hidden costs at lunch?" | "Be creative" is not an instruction | The AI now sees five strong examples and a list of dull phrases. It writes more ideas than needed, and the best ones stay. The next one was "We couldn't print it bigger." |
| The bowl on the web page moved in visible steps | Checking that something works is not checking how it feels | Every ingredient is now its own picture and moves separately |
| In a copy of the sheet, "Set up" would have emptied the company list | Test the dangerous buttons in a copy first | The set-up never touches an existing list |

## Built with care

- **Consent first.** Under German law (UWG §7), advertising emails need consent, also between companies. Drafts stay drafts until the person has agreed.
- **No invented proof.** No made-up customers, reviews or savings. The numbers in the ad test are marked as examples.
- **No keys in the code.** They are stored in the owner's Google account.
- **No cookies and no analytics** on the page.
- The bowl is a 3D picture of an example dish.

## Tools

| Part | Tools |
|---|---|
| Engine | Google Sheets, Google Apps Script, Gemini API, Serper.dev, OpenStreetMap data |
| Voice agent | Vapi |
| Page and Ad Studio | HTML, JavaScript, three.js, Blender, GitHub Pages |
| Building and checking | Claude, Gemini, Muse |

## What is in this project

| File | What it is |
|---|---|
| [`index.html`](index.html) | The lead magnet, everything in one file |
| [`studio.html`](studio.html) | The Ad Studio, which creates images, carousels and videos in the browser |
| [`code/growth-engine.js`](code/growth-engine.js) | The engine: Google Apps Script behind the sheet |
| [`code/start-screen`](code/start-screen) | The start screen in readable form: `server.js` for the logic, `window.html` for the design |
| [`code/start-screen.js`](code/start-screen.js) | The same start screen as one file with pictures and fonts, ready to paste |
| [`images`](images) | Pictures for this page |

The company list, the contacts and the call recording are **not** here, because they contain data about real people.

<details>
<summary><b>Run the engine yourself</b></summary>

1. Create an empty Google Sheet and open **Extensions > Apps Script**.
2. Paste `code/growth-engine.js` into the file `Code`. Add a second script file called `Screen` and paste `code/start-screen.js`.
3. Choose `setUpEverything` and click **Run**. Reload the sheet.
4. Use the menu **Growth Engine > Set up > Save my keys**. You need your own keys for Serper.dev and Gemini.
5. Click **Growth Engine > Open the start screen** and begin with step 1.

Use a browser profile with only one Google account. With two accounts, Google blocks the window.

The voice agent also needs a Vapi key. The web form needs its own web app deployment.

</details>

## Limits

- The rates for clicks and forms are assumptions. A real test would replace them in the first week.
- Contacts come from public pages and can be out of date.
- The voice call is a simulation in the browser, not a phone call.
- The text about taxes is for orientation and is not tax advice.
