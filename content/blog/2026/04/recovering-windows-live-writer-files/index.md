+++
title = "Recovering Windows Live Writer files"
date = 2026-04-14
+++

Over a decade ago, I used a program made by Microsoft called [Windows Live Writer](https://en.wikipedia.org/wiki/Windows_Live_Writer) for a couple years to write blog posts before uploading them to whatever blog platform I was using at the time.

That program used a proprietary file format. The blog platforms are lost to me now, an unfortunate casuality of my earlier habit of creating (and sunsetting) new websites all the time. Also, Windows Live Writer (and its sort-of successor [Open Live Writer](https://en.wikipedia.org/wiki/Open_Live_Writer)) are long since defunct. So while I still had the old .wpost files, I had no way to extract their contents. Until now.

I'm not good at reverse engineering. It's not a skill I ever developed. So, I asked Cursor to make for me a Python script to turn those .wpost files into Markdown files. And... it did. In the first pass.

Well, that was a good start, but the size of the .wpost files seemed to suggest they contained more than just text. So I had Cursor dig further and try to retrieve any image files that might be in there, and lo and behold, it found them!

So posts and images that didn't exist on the Internet anymore are now back online, thanks to Cursor and a bit of human curiosity. I've put the [wlw-extractor Python source code](https://codeberg.org/benovermyer/wlw-extractor) on Codeberg for others to use.

Here's a list of all the blog posts I recovered through this process.

- [The First Habit: Using Cash Only](@/blog/2010/01/the-first-habit-using-cash-only/index.md)
- [Time to lose the cards…](@/blog/2010/01/time-to-lose-the-cards/index.md)
- [Tripping up.](@/blog/2010/01/tripping-up/index.md)
- [WGR v1.0.3](@/blog/2010/03/wgr-v1-0-3/index.md)
- [Sherman Tanks for Nanocon](@/blog/2010/11/sherman-tanks-for-nanocon/index.md)
- [Coming in April–WGR 2!](@/blog/2011/03/coming-in-april-wgr-2/index.md)
- [A Craftsman’s Magic](@/blog/2011/06/a-craftsmans-magic/index.md)
- [Once, in a forest beyond time…](@/blog/2011/06/once-in-a-forest-beyond-time/index.md)
- [Two Systems, One Game](@/blog/2011/06/two-systems-one-game/index.md)
- [Eiridia, My Fantasy Setting](@/blog/2011/06/eiridia-my-fantasy-setting/index.md)
- [New RPG in the works!](@/blog/2011/06/new-rpg-in-the-works/index.md)
- [Quick update on Eiridia](@/blog/2011/07/quick-update-on-eiridia/index.md)
- [SWTOR First Impressions: The Sith Sorcerer](@/blog/2012/01/swtor-first-impressions-the-sith-sorcerer/index.md)
- [Soviet Faction for DUST: Tactics](@/blog/2012/01/soviet-faction-for-dust-tactics/index.md)
- [Vox Draconis](@/blog/2012/05/vox-draconis/index.md)
- [Live action role-playing. Why? Why not?](@/blog/2012/05/live-action-role-playing/index.md)
- [Thoughts on Board Games](@/blog/2012/06/thoughts-on-board-games/index.md)
