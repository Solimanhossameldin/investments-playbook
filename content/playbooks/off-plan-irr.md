---
{
  "order": 2,
  "slug": "off-plan-irr",
  "title": "Off-plan payment plans in Dubai",
  "category": "property",
  "tier": 1,
  "calculator": "off-plan-irr",
  "reviewed": "14 September 2026",
  "summary": "A Dubai post-handover payment plan quoted more than 8.24% above the front-loaded plan on the same flat costs more, not less, because 8.24% of the headline price is all the four year deferral is worth at a six percent discount rate; read backwards, the premium is the rate the developer charges, and ten percent higher is finance at 7.35% a year.",
  "question": "Is a Dubai post-handover payment plan worth a higher price?",
  "formula": "Monthly discount rate\n  m = (1 + annual discount rate) ^ (1/12) - 1\n\nPresent value of a plan\n  = down payment\n  + sum over k of (construction instalment / (1 + m)^k)\n  + handover payment / (1 + m)^months\n  + sum over j of (post-handover instalment / (1 + m)^(months + j))\n\nEffective discount to headline\n  = 1 - (present value / headline price)\n\nWhat a default costs, Article 11\n  ceiling  = retention band x contract price of the unit\n  retained = the lesser of amounts paid and the ceiling\n  refund   = amounts paid - ceiling, or nothing if that is negative\n\nThe ceiling is a fraction of the price. It is not\na fraction of what you have paid, and it does not\ngrow as you pay.\n\nThe premium the deferral can bear\n\n  Present value is linear in price, so a plan quoted\n  q% higher is worth (1 + q) x its value at the same\n  price. Setting the two plans equal:\n\n    q* = PV(plan A) / PV(plan B) - 1\n\n  At six percent, on the illustrative unit\n    PV(A) = 1,394,818   PV(B) = 1,288,608\n    q*    = 8.24% of the headline price\n          = AED 123,634\n\n  Above q*, the post-handover plan is the dearer one.\n\nThe rate the premium implies\n\n  q* read backwards: the discount rate at which a\n  quoted premium of q exactly cancels the deferral.\n  Solved rather than derived -- the rate sits inside\n  the exponents.\n\n    6% premium  -> 4.32% a year\n    8% premium  -> 5.82% a year\n   10% premium  -> 7.35% a year\n\n  A post-handover plan is vendor finance. The premium\n  is the interest, and it is not zero.",
  "failureModes": [
    "The break-even premium is computed on these two schedules, at this discount rate, on one unit. Both numbers move with all three, which is why the tables publish the whole curve rather than one figure, and why the method rather than the number is what transfers to the plan you are actually quoted.",
    "The implied rate is the rate on the deferral alone. It is not comparable to a mortgage without also carrying the mortgage's own costs -- the arrangement and valuation fees the Central Bank caps neither, and the two Land Department registrations -- and most banks will not lend against an off-plan unit before handover at all, so for many buyers the comparison is against cash rather than against credit.",
    "It assumes both plans are available on the same unit at the same headline price. They usually are not. Price the plans as actually offered or the comparison is fictional.",
    "It cannot price handover risk, which is the dominant risk in off-plan. A cheaper present value on a project that completes two years late is not cheaper.",
    "It ignores the costs that begin at handover: service charges from day one, the leasing lag before first rent, and any snagging and fit out.",
    "It assumes you can and will invest the money you have not yet paid. If it sits in a current account earning nothing, the real discount rate is close to zero and the whole advantage evaporates.",
    "It says nothing about whether the price itself is right. A brilliantly structured payment plan on an overpriced unit is still an overpriced unit.",
    "The assignment break-even excludes every fee the developer charges to process the transfer. Article 7 bounds those fees to administrative costs the Land Department has approved, but no register publishes the approved amounts, so the premium figures here are a floor on what an assignment has to clear rather than an estimate of it.",
    "The assignment arithmetic assumes the exit commission is charged on the value the unit transfers at, at this site's standard 2% plus VAT. A seller who negotiates the rate, sells without an agent, or whose assignee carries the commission moves every figure in that table, and the method rather than the number is what transfers.",
    "Article 6 gives the right to dispose of a registered off-plan unit, and the sale and purchase agreement commonly conditions the developer's processing of a transfer on a minimum share of the price having been paid. That condition is a contract term rather than a statutory one: no instrument sets the threshold, no cap constrains it, and the thirty-to-fifty per cent ranges printed for it elsewhere carry no source, so it is the clause to read in your own agreement before relying on the table above.",
    "The default arithmetic below is the statutory ceiling, not a prediction. Article 11 says how much a developer may keep, not how much he will ask for, and the rules and procedures stipulated in this Article are considered part of public order, so a contract term that goes further does not rescue him."
  ],
  "whenToUse": "Whenever a developer offers you a choice of payment plans, and specifically at the moment the extended plan is quoted at a higher price than the front-loaded one, because that is the moment the arithmetic on this page stops agreeing with the brochure. Run it before you discuss price, because the structure is often worth more than the discount you were going to ask for, and because the plan you sign also fixes what both exits cost you if your circumstances change: what a termination forfeits under Article 11, and what an assignment has to clear before it returns you a dirham.",
  "faqs": [
    {
      "q": "Is a Dubai post-handover payment plan really interest free?",
      "a": "A post-handover plan quoted ten percent above the front-loaded plan is vendor finance at 7.35% a year on the money you defer."
    },
    {
      "q": "How much can a Dubai developer keep if an off-plan buyer stops paying?",
      "a": "Crossing 60% completion moves the ceiling from 25% to 40%, which on this unit is a move from AED 375,000 to AED 600,000."
    },
    {
      "q": "How long does a Dubai developer have to refund an off-plan buyer after termination?",
      "a": "Whatever is above the ceiling must be refunded within one year from the termination of the agreement, or within sixty (60) days from the date of resale of the unit, whichever is earlier."
    },
    {
      "q": "Can a Dubai developer keep 30% of what was paid if work never started?",
      "a": "What the new Article 11 says instead is that where the developer has not commenced work for any reason beyond his control, without negligence or omission on his part, or where the project is cancelled by a final reasoned decision of RERA, the Developer must refund all payments made by the purchasers."
    }
  ],
  "sources": [
    {
      "name": "Law No. (19) of 2020 amending Law No. (13) of 2008, Article 11",
      "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20(19)%20of%202020%20Amending%20Law%20No.%20(13)%20of%202008%20Regulating%20the%20Interim%20Real%20Property%20Register%20in%20the%20Emirate%20of%20Dubai.html"
    },
    {
      "name": "Law No. (13) of 2008 Regulating the Interim Real Property Register, Article 3",
      "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2008/Law%20No.%20(13)%20of%202008.html"
    },
    {
      "name": "Law No. (8) of 2007 Concerning Escrow Accounts for Real Estate Development, Articles 7 and 14",
      "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(8)%20of%202007.html"
    },
    {
      "name": "Dubai Land Department, Request to Register the Initial Sale, service fees",
      "url": "https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/"
    }
  ]
}
---

A developer offers you a unit at one and a half million dirhams. Plan A is twenty percent down, sixty percent during construction, twenty percent at handover in thirty months. Plan B is ten percent down, thirty percent during construction, twenty percent at handover, and forty percent spread over four years after you get the keys. Take the construction instalments as monthly across the thirty months in both plans, and the post handover forty percent as monthly across the forty eight that follow, so that the figures below can be reproduced rather than taken on trust.

Both say one and a half million. Neither costs one and a half million, and they do not cost the same.

## Why later is cheaper

Money you have not paid yet is money you still own, and money you still own is earning. If your realistic alternative return is six percent, a dirham due in four years costs you about seventy nine fils today. Discount every instalment back to the present and you get what each plan actually costs in today's money.

On the two plans above, at a six percent discount rate:

| Measure | Plan A | Plan B |
|---|---|---|
| Headline price | 1,500,000 | 1,500,000 |
| Cost in today's money | 1,394,818 | 1,288,608 |
| Effective discount to headline | 7.0% | 14.1% |

Plan B is roughly one hundred and six thousand dirhams cheaper, on the same unit, at the same advertised price. That is seven percent of the purchase, which is more than most people negotiate off a price and considerably more than the agency commission they argue about. The [off-plan payment plan calculator](/calculators/off-plan-irr/) runs the same arithmetic on your own figures.

## The catch, priced: how much higher a price the deferral can carry

**On the illustrative unit, the four year post-handover deferral is worth 8.24% of the headline price at a six percent discount rate, which is AED 123,634, so a post-handover plan quoted more than 8.24% above the front-loaded plan on the same flat costs more in today's money rather than less.** That figure is the answer to the question the rest of this query's literature asks and leaves open.

Every page on post-handover plans, this one included until now, ends the comparison with some version of *compare them at their actual quoted prices*. It is the right instruction and it is not an answer, because the buyer standing in the sales office has been quoted a gap and has no way to tell whether the gap is small enough. The gap that is small enough is one number and it is exact.

Present value is linear in price. A plan quoted q percent higher has a present value of exactly (1 + q) times its present value at the same price, so the premium at which the two plans cost the same is arithmetic rather than a search:

    q* = present value of plan A / present value of plan B - 1

At the six percent used above, that is 1,394,818 / 1,288,608 - 1, or 8.24%. It is not a market observation and this site holds no dataset of developer premiums. A current launch list is the nearest thing to one, and [the Nakheel launches](/nakheel-launches/) are published here with the date they were read and the registration split priced per project. It is the ceiling your own discount rate puts on the premium you are willing to pay, and it moves with that rate:

| Your discount rate | Plan A, today's money | Plan B, today's money | Premium plan B can bear | In dirhams |
|---|---|---|---|---|
| 3% | 1,445,113 | 1,386,802 | 4.20% | 63,071 |
| 4% | 1,427,865 | 1,352,539 | 5.57% | 83,538 |
| 5% | 1,411,106 | 1,319,838 | 6.92% | 103,726 |
| 6% | 1,394,818 | 1,288,608 | 8.24% | 123,634 |
| 7% | 1,378,984 | 1,258,762 | 9.55% | 143,261 |
| 8% | 1,363,584 | 1,230,221 | 10.84% | 162,609 |
| 9% | 1,348,604 | 1,202,910 | 12.11% | 181,677 |
| 10% | 1,334,028 | 1,176,760 | 13.36% | 200,467 |

The direction is the one that catches people out. A **higher** discount rate lets the plan bear a **larger** premium, because the more your money is worth to you, the more the deferral is worth. A buyer whose cash would sit in a current account earning nothing has a discount rate near zero and a premium tolerance near zero with it: for him the post-handover plan is worth almost nothing, and any premium at all is a loss. The plan is worth most to the buyer who least needs it.

### Read backwards, the premium is an interest rate

A post-handover plan is vendor finance. The developer holds forty percent of the price for four years and charges for it in the headline. So the honest way to read a quoted premium is to ask what rate it corresponds to, which is the same relation inverted:

| Premium you are quoted | In dirhams | The rate it is finance at, a year |
|---|---|---|
| 2% | 30,000 | 1.41% |
| 4% | 60,000 | 2.85% |
| 6% | 90,000 | 4.32% |
| 8% | 120,000 | 5.82% |
| 10% | 150,000 | 7.35% |
| 12% | 180,000 | 8.91% |

**A post-handover plan quoted ten percent above the front-loaded plan is vendor finance at 7.35% a year on the money you defer.** The word *interest-free*, which appears on nearly every page selling these plans, is true of the schedule and silent about the price, and the price is where the interest is.

The reference point worth holding next to that column is the 5.00% the [refinancing page](/playbooks/refinancing-a-dubai-mortgage/) uses on its illustrative loan. It is an illustration rather than a market rate, and this site publishes no mortgage rate dataset, but it fixes the shape of the answer: at 5.00% the premium that breaks even is 6.92%, so a plan quoted much beyond that is dearer than the same money borrowed. Two things keep that from being a straight comparison, and both matter. A mortgage carries its own costs, including the arrangement and valuation fees [the Central Bank caps neither](/playbooks/refinancing-a-dubai-mortgage/) and two separate Land Department registrations. And most banks will not lend against an off-plan unit before handover at all, which for many buyers makes the real alternative cash rather than credit, and the relevant rate the one their cash actually earns.

Use what your money would genuinely earn if you did not hand it over, which for most people is a cash or bond rate, not a hoped for equity return. A high discount rate flatters back loaded plans twice over: once in the present value and again in the premium it will tolerate. Be conservative, or you will talk yourself into the wrong plan with your own optimism. The [off-plan payment plan calculator](/calculators/off-plan-irr/) runs the present value of both plans on your own schedules and discount rate; divide plan A's figure by plan B's and subtract one and you have your own break-even premium, which is the whole of the arithmetic above.

There is one more reason the extended plan is dearer than it looks, and it has nothing to do with the price: it is frequently offered only on the units that are harder to sell, on the floors nobody wants, in the phase that has not moved. That is not in any of the arithmetic above and it cannot be, so ask which units the plan is available on before you ask what it costs.

## The other half of the plan, which nobody prices

Everything above is true on the branch where you pay to the end. The plan also decides what happens on the branch where you cannot, and that branch is not a matter of negotiation. It is Article 11 of Law No. (13) of 2008, in the form [Law No. (19) of 2020](https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20(19)%20of%202020%20Amending%20Law%20No.%20(13)%20of%202008%20Regulating%20the%20Interim%20Real%20Property%20Register%20in%20the%20Emirate%20of%20Dubai.html) gave it.

The route runs through the Land Department rather than a court. The developer notifies the DLD; the DLD verifies the breach, serves a thirty (30) days' notice on the purchaser, and attempts to mediate an amicable settlement. If the notice expires without compliance, the DLD issues an official document recording the percentage of the project that has been completed. That percentage, and nothing else, decides what the developer may keep.

| Completion of the project | The developer may retain up to | Of what |
|---|---|---|
| Over 80% | 40% | The contract price of the unit |
| 60% to 80% | 40% | The contract price of the unit |
| Work commenced, under 60% | 25% | The contract price of the unit |

Read the third column twice, because it is the whole of the difference between this page and the brochure. Each band is written as a ceiling on **the value of the Real Property Unit stipulated in the Off-plan Sale agreement**. The ceiling is a fraction of the price of the flat. It is not a fraction of the money you have handed over.

Above 80% complete the developer has two further options instead of terminating: he may retain all amounts paid by the purchaser and claim the balance of the price from him, or ask the DLD to sell the unit at public auction. Neither resolves to a number without a sale, so neither is priced here.

### Three things follow, and all three are counterintuitive

Take the same illustrative one bedroom this site uses throughout, at AED 1,500,000, and a project under 60% complete. The ceiling is 25% of 1,500,000, which is **AED 375,000**.

| Paid so far | Developer may retain | Refunded to you | Share of your money lost |
|---|---|---|---|
| 300,000 | 300,000 | 0 | 100.0% |
| 480,000 | 375,000 | 105,000 | 78.1% |
| 600,000 | 375,000 | 225,000 | 62.5% |
| 840,000 | 375,000 | 465,000 | 44.6% |
| 1,200,000 | 375,000 | 825,000 | 31.3% |

**One: the standard deposit sits entirely inside the standard forfeiture.** Twenty percent of the price is AED 300,000. The ceiling is AED 375,000. A buyer who pays the deposit and then stops gets nothing back, and has still not reached the ceiling. On a 20% down payment there is no band of the plan, none at all, in which a refund exists.

**Two: paying more does not increase what you can lose.** The ceiling is fixed at signing by the price you agreed. Once your payments pass it, every further dirham is refundable. The dirham figure the developer may keep is the same at 480,000 paid and at 1,200,000 paid; only the proportion falls. The instinct to pay slowly to limit the downside is backwards. The downside was fixed the day you signed.

**Three: the refund falls as the building rises.** Crossing 60% completion moves the ceiling from 25% to 40%, which on this unit is a move from AED 375,000 to AED 600,000. Hold everything the buyer has done constant at AED 840,000 paid, eighteen months into the plan, and the amount he would be refunded falls from **AED 465,000 to AED 240,000** the day the project's completion percentage ticks past sixty. He did nothing. Nobody tells him. On this unit the drop reaches **AED 225,000** and stops there, because that is the full fifteen point step applied to the price.

That third figure is the one to ask about before you sign, because it is the only one that moves on somebody else's timetable, and it is the reason a buyer whose circumstances are wobbling is better off acting early than waiting to see.

### The band that no longer exists

A fourth band circulates widely: *up to thirty percent of the amounts paid, where work has not commenced*. It appears on several of the pages that currently rank for this question. It is the 2017 text, it was the only band ever measured against payments rather than the price, and the 2020 replacement does not contain it. What the new Article 11 says instead is that where the developer has not commenced work for any reason beyond his control, without negligence or omission on his part, or where the project is cancelled by a final reasoned decision of RERA, **the Developer must refund all payments made by the purchasers**. Not seventy percent of them. All of them.

If a developer, a broker or a page quotes you the 30% band, that is a reliable signal that nobody involved has opened the instrument since 2020.

### When the money comes back

Whatever is above the ceiling must be refunded within one year from the termination of the agreement, or **within sixty (60) days from the date of resale** of the unit, whichever is earlier. And the rules and procedures stipulated in this Article are considered part of public order, which in practice means a contract clause that keeps more, or keeps it longer, does not save the developer. It also means the arithmetic above is a floor on your position, not a hopeful reading of it.

## The exit nobody prices: selling the contract

**An off-plan buyer in Dubai does not need the developer's permission to sell before handover, and the premium he needs to come out level is AED 32,176 on a AED 1,500,000 unit, which is 2.15% of the price, but 10.73% of his own money if he has paid the standard 20% deposit.** Both halves of that come from instruments, and the second half comes from a drafting detail nobody points at.

Take the right first, because every brokerage page on this question treats it as a favour. Article 6 of Law No. (13) of 2008 says that Real Property Units sold off-plan and entered in the Interim Property Register **may be disposed of by way of sale, mortgage, or any other legal disposition**. The right attaches to the registration. It is the reason the Article 11 route above is the branch of last resort rather than the only branch, and it is the concrete form of "act early": a buyer whose circumstances are wobbling sells the contract, and only lands in Article 11 if he does not.

Article 3 still applies to the sale he makes: the disposition **will be void unless entered in that Register**. So an assignment is a Land Department transaction, not an arrangement between two people and a broker.

### What the premium has to cover

The seller's exit cost is the agency commission, and it is charged on the value the unit transfers at, not on the cash that changes hands between him and the assignee. At the 2% commission and 5% VAT this site uses throughout, the premium has to cover the commission on itself, so it solves rather than divides:

    premium = rate x price / (1 - rate),  rate = 2% x 1.05 = 2.1%

On the illustrative unit that is **AED 32,176**, a transfer value of AED 1,532,176, and a commission of exactly AED 32,176. The two are equal by construction: that is what breaking even means here.

The figure that matters is the second column, because the seller has not paid the price. He has paid a share of it.

| Share of the price paid | His money in | Break-even premium | As a share of the price | As a share of his money |
|---|---|---|---|---|
| 10% | 150,000 | 32,176 | 2.15% | 21.45% |
| 20% | 300,000 | 32,176 | 2.15% | 10.73% |
| 40% | 600,000 | 32,176 | 2.15% | 5.36% |
| 60% | 900,000 | 32,176 | 2.15% | 3.58% |

The premium does not move. The share of his capital it represents halves every time his money in doubles. A buyer two instalments into a plan needs the unit to have appreciated **more than a fifth of everything he has put in** before an assignment returns him a dirham, and a buyer who has paid 60% needs a twentieth of it. Nothing about the market sets that. The share paid does, and it is the one input he controls.

This is also why the two exits are not alternatives at every point. Early in a plan the assignment break-even is at its worst and the Article 11 refund is at its worst: below the retention ceiling there is no refund at all. Both exits are expensive for the same reason, and the plan that gets a buyer past both faster is the front-loaded one, which is the opposite of what the present value arithmetic at the top of this page recommends. That tension is real and this page will not resolve it for you.

### The developer's fee, and the article that bounds it

Every page on off-plan resale prints a developer transfer or NOC fee as a range, five hundred to five thousand dirhams, developer-set, with nothing under it, and calls it unregulated. It is not unregulated. Article 7 of the same law reads: **No Master Developer or Sub-developer may charge any fees on the sale, resale, or on any other legal disposition** of the Real Property Units which are completed or sold off-plan, **except those administrative costs which are approved by the Department**.

Read plainly, that is a prohibition with one exception, and the exception is not "whatever the developer's schedule says". It is a cost the Land Department has approved. Three things follow:

- The fee is bounded by an instrument, so a figure quoted to you is answerable to something. The question to put in writing is not "can you reduce it" but **on what Department approval does this figure rest**.
- No register publishes the approved amounts, which is why no figure for the fee appears anywhere on this page or in any table on it. The arithmetic above is a floor, not an estimate, and the gap between the floor and the bill is exactly the size of this disclosure gap.
- A developer fee that is not an approved administrative cost is prohibited rather than merely steep. That is a different conversation from a negotiation, and it is available to any buyer who has read nine lines of the law his unit is registered under.

Articles 6 and 7 are as enacted in 2008. The three amending laws, Law No. (9) of 2009, Law No. (19) of 2017 and Law No. (19) of 2020, replace Articles 2 and 11 and leave both untouched.

## What escrow does, and what it does not

Escrow is the protection buyers are told about and the one most often misdescribed. Under [Law No. (8) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(8)%20of%202007.html), an escrow account is opened by written agreement between the developer and the escrow agent whereby the payments made by off-plan purchasers, or by the financers of the project are deposited in an account opened with the Escrow Agent in the name of the project. The agent must retain five percent (5%) of the total value of each Escrow Account once the developer obtains the completion certificate, and that retention is released to the Developer one (1) year from the registration of Units in the name of purchasers.

Read plainly, that is a mechanism for keeping the project's money inside the project and holding back a slice against defects for a year after title passes. It is real and it is materially better than what existed before 2008. It is not a guarantee that the tower completes, not a guarantee of the date, and not a guarantee of the value at handover. Escrow protects the money from being spent on something else. It does not protect your timeline, and Article 11 is what governs your money if you are the one who cannot continue.

## Registering the initial sale

An off-plan purchase is registered in the Interim Real Property Register, and this is not paperwork. Article 3 of Law No. (13) of 2008 says that any sale or other legal disposition that transfers or restricts ownership **will be void unless entered in that Register**.

The Land Department's own page for the [initial sale registration](https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/) prints the 4% as two halves: **The seller: 2% of the sale value** and **The purchaser: 2% of the sale value**, plus AED 10 knowledge and AED 10 innovation fees. On an initial sale the seller is the developer. On this unit that is AED 30,000 on each side.

That matters more off-plan than it does on a resale. On the resale market the other half belongs to an individual who will simply refuse, which is why [the buyer normally carries all 4%](/playbooks/net-rental-yield/). Off-plan, the counterparty is a developer with a sales target, running a launch, in a market where the fee is routinely absorbed as an incentive. It is a 30,000 dirham question and it is asked at the point of sale or not at all.

The AED 1,000 Oqood charge, which brokers frequently quote to buyers, appears on that same page under self-registration fees for developers, for provisional sale. It is filed as a developer's cost, not a buyer's.

## What this deliberately does not cover

Handover risk. That is the actual risk in off plan, and no discount rate captures it. It is also the whole of the case for [buying ready instead](/playbooks/off-plan-vs-ready/), which deserves to be priced rather than waved at. A plan that looks cheaper in present value is worthless if the tower completes two years late or the developer restructures.

Nor does it include the costs that arrive with the keys: [service charges](/playbooks/service-charge-and-reserves/) that start at handover whether or not you have a tenant, the leasing lag before the first rent, and the possibility that the market price at handover is below what you contracted to pay. The [Dubai price index](/dubai-price-index/) is the honest record of how often that last one has happened.

Every instrument cited here is listed, with what it sets and a link to the official text, in the [Dubai property law register](/dubai-property-law/).
