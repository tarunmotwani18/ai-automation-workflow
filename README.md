# AI growth engine for B2B lunch leads

**One Google Sheet that finds companies, writes the outreach, makes the ads and catches the leads.**
Type a city, choose who you want to talk to, and the same engine works again without a change in the code.

[![The lead magnet on a computer and a phone](preview.jpg)](https://tarunmotwani18.github.io/ai-automation-workflow/?lang=en)

### [Open the live page](https://tarunmotwani18.github.io/ai-automation-workflow/?lang=en) · [Open the Ad Studio](https://tarunmotwani18.github.io/ai-automation-workflow/studio.html) · [Read the code](code/growth-engine.js)

| 242 | 52 | 35 | 2 |
|:---:|:---:|:---:|:---:|
| companies checked | fit the ideal customer | ads with 18 different ideas | cities tested, the second one in a quick run |

> Case study demo by Tarun Motwani. This is not an official Bella&Bona project. No company was contacted and no ad was published.

---

## One screen that says what to do next

The engine has a lot of data. So there is one window on top of it that always answers three questions: **What is happening? What is next? Which button do I press?**

![The start screen shows the next action and five steps](images/start-screen.jpg)

Five steps, from choosing a city to following up a lead. New users don't have to understand the sheet behind it. *The companies in the picture are invented.*

## How it fits together

**There are two ways to a customer. Both lead to the same web page, and from there to a demo.**

![Way 1: the engine finds companies, writes five messages, and a person approves them. Way 2: the engine writes ads, checks them for false claims, and creates images and videos. Both link to the same web page, which shows the cost and writes a proposal. If the person agreed, an AI calls. The goal is a demo request, and a person confirms the date.](images/how-it-works.jpg)

<details>
<summary><b>The same steps as a table: what goes in, what comes out</b></summary>

| Step | What goes in | What the engine does | What comes out | Made with |
|---|---|---|---|---|
| **Find companies** | A city and a person to talk to | Searches public pages, reads the facts, gives points | A top 10 with reasons and sources | Serper.dev, Gemini, OpenStreetMap |
| **Write messages** | The top 10 | Uses one real reason for each company | Five messages for each, as drafts | Fixed texts, Gemini |
| **A person approves** | The drafts | Lets you approve only what you have opened | Messages that are ready to send | Start screen |
| **Make ads** | A brief: persona, format, idea, headline | Writes ideas, keeps the best, rejects false claims | Images, carousels and videos | Gemini, Ad Studio |
| **Web page** | A click on an ad or on a link in a message | Calculates the cost and writes a proposal | A lead with score, task and follow-up | GitHub Pages, Apps Script |
| **AI call** | A lead who agreed | Talks, answers doubts, offers a demo | Status, summary and next step | Vapi, Gemini |

</details>

Everything is saved in one Google Sheet. It remembers which ad brought which lead, so the engine can stop weak ads and write more of the strong ones.

## The four builds

### 1. Lead engine

Turns a city into a ranked list of companies.

- Finds company names, then checks size, industry, address, lunch situation and one contact person
- Looks for buying signals, such as hiring, a new office or growth
- Shows the points for every score, and a source for the facts
- The tab "How it works" explains every rule and every calculation with a real example
- Says "unknown" when no source gives an answer. Estimates are marked and never reach the top 10

**Test:** 242 companies checked in Nuremberg, 52 fit the ideal customer. A quick run for Hamburg with a finance persona needed only two changed settings and no change in the code.

### 2. Outreach engine

- Writes five messages in 15 days for each of the top 10 companies: three emails and two for LinkedIn. Each one starts with a real reason, and the cost example fits the size of the company
- An AI voice agent runs a simulated qualification call. It says that it is an AI, answers objections and arranges a demo. A person confirms the date
- **Another persona?** The engine finds new contacts and writes new messages. The old ones are saved and can be put back with one click
- The result goes back to the sheet: status, summary and next step
- **No outreach message leaves without a click from a person.** "Approve" works only after every message was opened

![Messages can be approved only after they were opened](images/approve-messages.jpg)

*All companies in this picture are invented.*

### 3. Creative engine

The brief has four parts: persona, format, idea and headline. The AI writes more ideas than needed, the engine keeps the strongest ones, the quality check reads them, and the Ad Studio turns them into finished files in the browser.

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
- The follow-up email is the only automatic one, and only if the person agreed. In this demo, it goes only to test addresses

**Try it** with a made-up company. It creates a real row in the demo sheet.

## Change one thing, and the engine follows

| You change | What happens | New search? |
|---|---|---|
| The city | New companies, messages and ads | Yes |
| The persona | New contacts and messages. The old ones are saved and can come back | A few |
| The minimum size or the distance | The list and the scores change at once | No |
| The ad brief | New ads, checked for false claims | No |

## What runs automatically, and what doesn't

| Automatic | Only with a person |
|---|---|
| Find, check and score companies | Approve every message |
| Write drafts in German and English | Start an AI call, and only if the lead agreed |
| Check ads for false claims | Decide which ads go live |
| Save leads, create tasks, write the report | Send outreach to a company |
| Send the follow-up email, if the person agreed | Confirm the date of a demo |

## €0 so far for the tools inside the engine

I built and tested the engine with free plans and free software. That forced me to design it so that it wastes nothing.

| The limit | How the engine saves |
|---|---|
| Free searches are limited | It shows the cost before a run, stops after 15 companies in a quick run, and never checks the same company twice |
| Free AI use is limited | One request reads several companies at once. Fixed texts are used where no AI is needed |
| Minutes of the voice agent are limited | A call ends after 8 minutes at the latest |
| Video tools cost money | The Ad Studio makes the videos with code, so a new one costs nothing |

Free plans have limits. For real volume, I plan about €80 in the first month.

## What went wrong, and what I changed

| What happened | What I learned | What I changed |
|---|---|---|
| I got lost in my own sheet. It had about 18 tabs, and I didn't know what to do next | A working tool is not the same as a usable one | One start screen with five steps. I tested it with the same four tasks: first with the tabs, then with the screen |
| The AI wrote correct but boring ads, such as "Hidden costs at lunch?" | "Be creative" is not an instruction | The AI now sees five strong examples and a list of dull phrases. It writes more ideas than needed, and the best ones stay. The next one was "We couldn't print it bigger." |
| The bowl on the web page moved in visible steps | Checking that something works is not checking how it feels | Every ingredient is now its own picture and moves separately |
| In a copy of the sheet, "Set up" would have emptied the company list | Test the dangerous buttons in a copy first | The set-up never touches an existing list |

## Built with care

- **Consent first.** Under German law (UWG §7), advertising emails need consent, also between companies. So the first contact is a [letter with a QR code](docs/sample-letter.pdf). Emails stay drafts until the person has agreed on the web page.
- **No invented proof.** No made-up customers, reviews or savings. The numbers in the ad test are marked as examples.
- **No keys in the code.** They are stored in the owner's Google account.
- **No cookies and no analytics** on the page.
- The bowl is a 3D picture of an example dish.

## Tools

| Part | Tools |
|---|---|
| Engine | Google Sheets, Google Apps Script, Gemini API, Serper.dev, OpenStreetMap data, a [public list of job ads](https://github.com/ashishtiwari03/work-in-germany) |
| Voice agent | Vapi |
| Page and Ad Studio | HTML, JavaScript, three.js, Blender, GitHub Pages |
| Building and checking | Claude, Gemini, Muse |

All of these were really used. Ad accounts, a mail service and a CRM are only part of the plan.

## What is in this project

| File | What it is |
|---|---|
| [`index.html`](index.html) | The lead magnet, everything in one file |
| [`studio.html`](studio.html) | The Ad Studio, which creates images, carousels and videos in the browser |
| [`code/growth-engine.js`](code/growth-engine.js) | The engine: Google Apps Script behind the sheet |
| [`code/start-screen`](code/start-screen) | The start screen in readable form: `server.js` for the logic, `window.html` for the design |
| [`code/start-screen.js`](code/start-screen.js) | The same start screen as one file with pictures and fonts, ready to paste |
| [`docs/sample-letter.pdf`](docs/sample-letter.pdf) | The first letter to a company, in German and English. Its code L01 shows which leads came from a letter |
| [`images`](images) | Pictures for this page |

The company list, the contacts and the call recording are **not** here, because they contain data about real people.

<details>
<summary><b>Run the engine yourself (needs your own keys and some set-up)</b></summary>

1. Create an empty Google Sheet and open **Extensions > Apps Script**.
2. Paste `code/growth-engine.js` into the file `Code`. Add a second script file called `Screen` (type: Script, not HTML) and paste `code/start-screen.js`.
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
