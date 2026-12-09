# Speaker notes: open questions

The speaker notes in `src/notes.json` now tell the story and leave the figures on the slides. The exact numbers moved to a "Numbers" tip on each step, so the presenter can answer a question without reading them aloud.

Some lines guess at intent or history. Answer the questions below, and the notes can be made specific. Each question names the step ids it affects.

## The audience and the talk

1. **Who is the audience?** For example: BizStream developers, a mixed internal group with editors and PMs, or a conference. This changes how much Kentico and web-dev background the notes can assume.
   - Affects: all steps.
2. **How long is the slot?** The deck has 141 steps. At roughly 15 seconds per step that is about 35 minutes before questions.
3. **Is there a live demo of the admin?** If yes, the `cmseditor:*` steps can become a hand-off to the demo instead of a narrated walk-through.
4. **What should people do after the talk?** For example: try it, give feedback, consider it for a client project, or just know it exists. The closing line in `cmsquestions:end` should point there.
   - Affects: `cmsquestions:end`, `cmsquickstart:*`.

## Goose and you

5. **Who made Goose?** Answered: Wouter van Oortmerssen. The new `wouter` slide covers him, using his site (strlen.com) and the Goose SDK README.
6. **Why is Goose ahead on the 16M-record memory test?** The notes avoid giving a reason. If the reason is the stack model (no per-object heap headers, no allocator overhead), say so in `bench:goose`. It ties the benchmark back to the memory slides.
   - Affects: `bench:goose`.
7. **Was there a specific moment that made you try a web server in Goose?** The notes say "My day job is the web, so my first question was...". Replace this with the real story if there is one.
   - Affects: `web:intro`.
8. **Was the Flask, Express and Goose test the raw Goose server or gweb?** And on what machine? Someone will ask.
   - Affects: `web:*`.

## gweb

9. **Is "one worker each" right for the gweb vs Next.js test?** Was Next.js run with `next start` in production mode?
   - Affects: `gwebvsnext:intro`, `gwebvsnext:pages-goose`.
10. **Is "Small enough to email" fair for 0.4 MB?** Is that the stripped binary alone or the whole deploy?
   - Affects: `gwebvsnext:deploy-goose`.

## goose-cms

11. **"I" or "we"?** Answered: "I". The notes and the slides now say "I" wherever they mean the builder. "We" and "us" stay only where they mean the audience, as in "most of us".
12. **What exactly is "the weight" of Kentico you wanted to avoid?** For example licensing cost, hosting size, .NET upgrade pain, or slow page builder performance. A real example from a client project would make `cmsoverview:why` land.
    - Affects: `cmsoverview:why`, `cmsdrivers:model`.
13. **"The thing our team works with every day: a content management system."** Is this accurate and something you are comfortable saying in front of this audience?
    - Affects: `next:intro`, `cmsdrivers:model`.
14. **What is the status of goose-cms?** For example a prototype, used internally, or planned for a client. Is it public, and under what license? People will ask "can I use this?"
    - Affects: `cmsquickstart:*`, `cmsquestions:end`.
15. **Why these six CMSes?** For example: the ones clients ask about, or the ones with a free self-hosted version. Kentico is out because of the license. Say that out loud, since the audience will notice.
    - Affects: `cmsbench:intro`.
16. **Did search really get more attention than anything else?** The notes say so in `cmssearchindexes:intro`, because it has five slides.
17. **Was the "page barely got faster" moment a real surprise?** The notes tell it as one in `cmssearchprofile:index`. If it was expected, reword it.
18. **Template rebuild: say "a few seconds" (7 s full build) or "about 3 seconds in dev mode"?** The notes use "a few seconds" and keep both numbers in the tip.
    - Affects: `cmstradeoff:rebuild`.
19. **Editor score.** It comes from agent-driven editor tasks, not human editors. The notes say "when we had agents do the same editing tasks". Did any human editors try it? A real editor quote would be stronger.
    - Affects: `cmstradeoff:score`.
20. **Agents as users.** How long did the project take, and roughly how much of the code did agents write versus you? This audience will very likely ask. Should the talk answer it up front?
    - Affects: `cmshowbuilt:*`.
21. **The 4.5 of 5 stop bar.** Was it set in advance, or picked once scores stopped improving? The notes say "I set a bar ... and stopped there."
    - Affects: `cmshowbuilt:stop`.
22. **Postgres.** It is "coming next" on the libraries slide. Is there a timeline worth saying?
    - Affects: `cmslibs:row2`.
