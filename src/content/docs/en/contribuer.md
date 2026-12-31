---
title: Propose or change a criterion
description: "How to correct a RIA31 criterion, propose a new one or translate a sheet, with or without a GitHub account."
traduction: "a-relire"
editUrl: false
tableOfContents: false
---

Anyone can propose a change to V2. The INR AI working group reads each proposal and decides. V1 is frozen: report its errors and the working group will take them into account in V2.

## Without an account

Write to gtia (@) institutnr (.) org with:

- the code of the criterion, for example `STR-1.04`;
- the current text and your proposal;
- the reason for the change, and your source if you quote a figure or a law.

## Correct a sheet with GitHub

You need a free GitHub account.

1. Open the sheet on this site, then choose **Edit this page** at the bottom of the page.
2. GitHub offers to create your copy of the project (*fork*). Accept.
3. Correct the text, then choose **Commit changes**.
4. Explain your change in one sentence, then send the *pull request*.

Automatic checks verify your proposal in about a minute. A member of the working group then reviews it. The site is updated once they agree.

## Propose a new criterion

[Open a proposal on GitHub](https://github.com/Institut-du-Numerique-Responsable/ria31/issues/new?template=proposal.yml) or write to the working group. Include:

| Item | What it contains |
|---|---|
| Question | A single question, in simple words, of 150 characters at most, that can be answered with yes or no |
| Why | The risk or the benefit, with a source |
| Example | A concrete situation, with a person and what the AI does or must not do |
| How to test | The check to carry out, specific to this question |
| Indicators | The measure to track |
| Limitations | The cases where the criterion does not apply |

The working group assigns the code of the criterion. A number published in V1 keeps its meaning: a new criterion receives a free number.

## Change the data of a sheet

Each criterion has two files with the same name:

- the text, in `src/content/docs/v2/`, for example `str-1-04.md`;
- the difficulty, roles, themes and SDGs, in `src/content/criteres/v2/`, for example `str-1-04.yaml`.

Add a line to the [change log](/en/journal-v2/), in `src/content/docs/journal-v2.md` and in its English version `src/content/docs/en/journal-v2.md`: the date, the criterion, the text before and the text after.

Leave a field empty if you do not know its value. Do not change the status: the working group takes care of it.

## Cite a reference document

Does your text cite a law, a standard or a guide? Add the document to `src/lib/references.ts`: its name in French and in English, its address, and the word that refers to it in the sheets. Each sheet that uses this word then shows the link.

Open the address before you add it. Do not cite a document you have not read.

## Translate a sheet

The whole site exists in French and in English. The English texts are in `src/content/docs/en/`, under the same name as the French file. French remains the reference.

Each translation has a `traduction` field:

- `a-relire` (to be reviewed): nobody has reviewed the text yet. A notice says so on the English page.
- `validee` (approved): a native English speaker has reviewed the text. Only they change this field.

Are you correcting a French text? Correct its translation too, or mention it in your proposal. A page without a translation is shown in French with a warning.

## Your rights

You publish your texts under the [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.en) licence and your code under the [European Union Public Licence (EUPL) 1.2](https://github.com/Institut-du-Numerique-Responsable/ria31/blob/main/LICENSE). GitHub publicly shows your username and the email address of your commits, unless you hide it in your settings.

You can ask to appear on the [contributors page](/en/contributeurs/).
