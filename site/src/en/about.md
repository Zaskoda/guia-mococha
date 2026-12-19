---
key: about
title: "About this guide"
navTitle: "About the guide"
description: "What Guía Mocochá is, who makes it, how we verify information, and how to add your business or correct something."
lead: "An independent, bilingual guide to Mocochá, made by neighbours for neighbours, newcomers and visitors."
icon: book
---
## What it is

Information about Mocochá is scattered across Facebook groups, maps with stale data, rental listings and what each person happens to know. This guide gathers it, puts it in order and dates it.

- **It is not an official site.** It doesn't belong to the town council or to any party, and it takes no position on local politics. For official matters we link to official sources.
- **It is not a social network.** There are no accounts, comments or forum. We send you to where the community already talks.
- **It sells nothing.** Being listed is free. There are no paid adverts.
- **It is in Spanish and English**, because the town has neighbours and visitors in both languages.

## How we work

1. **Verified, not copied.** Every place in the directory must be confirmed in person. We don't copy Google Maps listings.
2. **With a source and a date.** The foot of each page lists its sources and the date it was last checked.
3. **Honest about what we don't know.** What is still unconfirmed is marked like this: {% tbd "example" %} In this first version there is quite a lot of it.
4. **Privacy.** We put no private homes on the map and publish no profiles of people without their written permission. If you appear in a photo and want it removed, it will be.
5. **What changes fast gets linked.** Fiesta programmes, bus times and offers live at their source; here you'll find what lasts.

<h2 id="corregir">Add or correct something</h2>

Do you run a business or offer a service in Mocochá, Tekat or Toó? Did you spot a mistake? Do you know something marked “to be confirmed”?

<div class="note">

{% if site.contact.whatsapp or site.contact.email or site.contact.form %}
{% if site.contact.whatsapp %}- **WhatsApp:** [{{ site.contact.whatsapp }}](https://wa.me/{{ site.contact.whatsapp | replace("+", "") | replace(" ", "") }}){% endif %}
{% if site.contact.email %}- **Email:** [{{ site.contact.email }}](mailto:{{ site.contact.email }}){% endif %}
{% if site.contact.form %}- **Form:** [open]({{ site.contact.form }}){% endif %}
{% else %}
{% tbd "The guide's contact (WhatsApp or a form) will be published here before launch." %}
{% endif %}

</div>

To appear in the directory we need:

- The name of the business or service and what it offers.
- Its location (street and cross streets), or “home delivery / call-out”.
- Hours, phone or WhatsApp, and social media if you have it.
- A photo, if you like.
- Your OK to publish it.

## Who makes it

The guide was started by a Mocochá resident with the help of AI tools for research and drafting, with the intention that people from the town review it and carry it on. The code and data live in a repository that anyone local could take over.

<div class="note note--warn">

**About the Spanish version.** The Spanish text of this first version has not yet been reviewed by someone from the town. Where the two languages disagree, treat neither as final and [let us know](#corregir).

</div>

## Credits and licences

Photos, maps and data: see [Credits]({{ 'credits' | href }}).
