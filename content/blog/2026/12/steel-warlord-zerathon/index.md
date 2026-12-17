+++
title = "Making Steel Warlord Zerathon"
date = 2026-12-17
description = "Two months of making a Gundam-inspired auto-battler, what I learned about working with AI, and the continuing adventures of one randomly generated pilot."
[taxonomies]
tags = ["gaming", "software development", "procedural generation"]
+++

Back in May, when I was [trying to decide what to build for textjam](@/blog/2026/05/entering-textjam-spring-2026/index.md), I wrote the following.

> I was tempted to pursue a bigger project, but given my inexperience in writing games, I would probably underestimate how much time it takes.

Anyway, I'm making a 3D game about giant robots.

<link rel="stylesheet" href="./screenshots.css">

On October 19, Genesis kicked off [T-Minus30](https://www.genesiscentre.ca/t-minus30). The idea was to pick something you'd like to build, use AI to help you build it, and see how far you could get in thirty days.

Well, there's a game called [_Mechabellum_](https://store.steampowered.com/app/669330/Mechabellum/) that has a "practice" mode, and I'd been wanting to expand on that and make a whole single-player game out of it. Here was an excuse to do just that.

If you've never played an auto-battler, the basic idea is that you buy a bunch of units, arrange them on the battlefield, and then sit back and watch them fight. At some point during the ensuing carnage it becomes painfully obvious that you ought to have put those guys over _there_. You get some more money and another crack at it.

In _Steel Warlord Zerathon_ you can move the new guys around all you like until you hit Ready. The guys you bought last round, however, are going to start right where you put them last round. So, given another 500 credits, what are you going to do about it? Buy some artillery to shell the guys who just wiped out your infantry? Spend the money on better armor for your one really expensive mech?

## Mech Wars 2283

That was the original name. I went back through the git history and had Codex check out and run several versions of the game to get screenshots for this post. Here's the very first commit, from October 20.

<figure class="zerathon-shot">
  <a href="./mech-wars-2283.webp"><img src="./mech-wars-2283.webp" width="1600" height="900" alt="Two rectangular formations of little cyan boxes flank a single tall cyan box on a hex grid in front of a city of blocks."></a>
  <figcaption>October 20. The tall blue box in the middle cost me four times as much as the 24 little blue boxes on the left.</figcaption>
</figure>

That box had an energy rifle and a combat knife.

There was quite a bit of game there already. You could buy units, change their formations, fight a battle, get a report on how badly you'd done, and go on to the next round. You could even quit and come back to your saved game. I used Godot and GDScript for this, and I'm still using both.

Four days later I'd renamed the game _Steel Warlord Zerathon_, moved the proceedings to Mars, and given the box a pilot.

<figure class="zerathon-shot">
  <a href="./mars.webp"><img src="./mars.webp" width="1600" height="900" loading="lazy" alt="A blocky grey mech with yellow markings strides past a Martian settlement. The unit panel identifies the pilot as Sana Reyes."></a>
  <figcaption>October 24. That's Silent Crown on the right, just to the left of the pilot's picture.</figcaption>
</figure>

A Zerathon is one of the big, individually named mechs. When you recruit one, you get the pilot with it. In this case the pilot is Sana Reyes. In the October version Sana's a Duelist, which means she'll try to close with the enemy to use that knife. She's also Heavy Footed, which means it'll take her a while to get there.

For all of three days in October you could save up to three of these pairs and hire them again in subsequent matches, complete with all their accumulated experience and equipment. I took that out. Now you get a fresh batch of pilots each game.

One of the things that _does_ carry over is what you've unlocked through achievements. For example, if you manage to keep ten mechs alive through a round, the Aegis Dome can turn up in the ability store in your next game. You can lose the match and still get it.

## Enter Gundam

Much as I like _Mechabellum_, I wanted Zerathon to look very different. I have very fond memories of watching _Gundam Wing_, so I decided to take my cues for the art from _Gundam_. I'm also working my way through _Mobile Suit Gundam: The Witch from Mercury_ at the moment.

That seemed particularly appropriate for a game where the mech is as much a character as the person piloting it. I mean, it took all of four days for "the tall blue one" to become _Silent Crown_.

<figure class="zerathon-shot">
  <a href="./sprint-deadline.webp"><img src="./sprint-deadline.webp" width="1600" height="900" loading="lazy" alt="A blocky red and white Silent Crown with a V-shaped crest marches between two groups of much smaller blue Centurions on Mars."></a>
  <figcaption>November 18, the last day of T-Minus30. Same opening purchases as in the first screenshot.</figcaption>
</figure>

By the end of the thirty days there were three different opponents, each with their own ideas about what constituted a good army. Marshal Rook was quite happy to throw hordes of Centurions (the former little blue boxes) at you, backed up by a few Zerathons. Commander Vesper liked to hide snipers and artillery behind the Centurions. Warden Bastion had access to every unit in the game, plus a 15% bonus to health and armor, just to be irritating.

November 18 came and went. I kept working on the game.

## The continuing adventures of Sana Reyes

One of the pleasant side effects of my obsession with procedural generation is that I can give the game the same random number seed in several different versions and see what happens. The seed for these screenshots was 2283. As it turns out, I got Sana Reyes in Silent Crown, Kira Okafor in Solar Sentinel, and Ren Park in Solar Nomad every single time I opened up a version that had pilots.

Have a look at what happened to the three of them over the course of about two months. You can click on any of the screenshots in this post to see it at full size.

<fieldset class="zerathon-recruits">
  <legend>Recruitment screen</legend>
  <label><input type="radio" name="recruits" value="oct24" checked> Oct. 24</label>
  <label><input type="radio" name="recruits" value="nov24"> Nov. 24</label>
  <label><input type="radio" name="recruits" value="dec04"> Dec. 4</label>
  <label><input type="radio" name="recruits" value="dec17"> Dec. 17</label>
  <figure class="zerathon-shot" id="oct24">
    <a href="./recruits-october-24.webp"><img src="./recruits-october-24.webp" width="1600" height="900" loading="lazy" alt="Sana, Kira and Ren in simple, straight-on portraits on silver cards. All three mechs are medium frames."></a>
    <figcaption>October 24. The first procedurally generated pilot portraits.</figcaption>
  </figure>
  <figure class="zerathon-shot" id="nov24">
    <a href="./recruits-november-24.webp"><img src="./recruits-november-24.webp" width="1600" height="900" loading="lazy" alt="Three illustrated anime faces on green cards. Sana now has wavy hair and pilots a light mech."></a>
    <figcaption>November 24. Layered 2D illustrations, complete with dramatic lighting.</figcaption>
  </figure>
  <figure class="zerathon-shot" id="dec04">
    <a href="./recruits-december-04.webp"><img src="./recruits-december-04.webp" width="1600" height="900" loading="lazy" alt="The same green cards with early 3D heads against grey backgrounds. Bright light washes out most of Sana's face."></a>
    <figcaption>December 4. The first attempt at 3D portraits. Poor Sana.</figcaption>
  </figure>
  <figure class="zerathon-shot" id="dec17">
    <a href="./recruits-december-17.webp"><img src="./recruits-december-17.webp" width="1600" height="900" loading="lazy" alt="Sana rests her chin on her hand against a fiery sky, Kira faces forward and Ren looks over his shoulder. Each card has a separate area for traits."></a>
    <figcaption>December 17. Same three pilots, thirteen days later.</figcaption>
  </figure>
</fieldset>

By November, Sana was a Sharpshooter with particularly lousy side armor, and Silent Crown was a light Zerathon armed with a Z-13 Blast Rifle. I'd be inclined to let her shoot at things from a distance.

Incidentally, there were five hairstyles available in the first 3D version. There are now 125. I seem to have built a character generator again.

## Working with AI

I'd already been using AI fairly extensively on [Iron Arachne](@/blog/2026/09/iron-arachne-workshop-update/index.md) by the time I started on Zerathon. The biggest thing I've learned from working on Zerathon is to quit trying to one-shot things.

Take a look at the November 24 and December 4 portraits again. If I'd asked Codex to improve the November portraits and gotten the December 4 version back, I'd have been pretty annoyed. But for the first stage of moving to 3D, the question was a lot more specific. Can I get a 3D model of a pilot to show up on the card, using the same pilot data I already have?

Well, yes. Apparently I can.

Now I can do something about the lighting. I can change the pose. I can have Codex render the same pilot in several different poses with the same lighting, and then see what that looks like at the size it'll actually appear in the game. It's a heck of a lot easier to figure out what's wrong with a picture when you can put it beside another one where you've only changed one thing.

The mechs are a more involved example. Here's Silent Crown in November. I think you can probably see the _Gundam_ influence by this point.

<figure class="zerathon-shot">
  <a href="./silent-crown-november.webp"><img src="./silent-crown-november.webp" width="1600" height="900" loading="lazy" alt="Silent Crown in November, a slender red and white mech with pointed shoulders, narrow ankles and a white rifle, beside Sana's illustrated card."></a>
  <figcaption>November 24. Silent Crown and Sana Reyes.</figcaption>
</figure>

For a new model, I can look over a sheet of sketches, pick one I like, and have Codex work from that. Once I've got the basic shapes in Blender I can look at the thing from several angles. Have a look at Silent Crown's ankles in the screenshot above. These days a light Zerathon stands 17 metres tall. That's an awful lot of robot to perch on those things.

There's a lovely little problem with putting all kinds of detail on a mech. You can spend ages getting its face just right, zoom out to where you're actually going to be playing the game, and its face disappears. One of the things I borrowed from [_The Witch from Mercury_](https://en.gundam-official.com/witch-from-mercury/mobile-suit/1/) was the way a little bit of bright color under a heavy brow gives you something to pick out even at a distance.

Of course, the feet can look perfectly reasonable in a still image and then slide all over the bloody place when the mech starts walking. So there's another stage where I have Codex run the game and record the mech walking around. I can watch what happens to the foot that's supposed to be planted on the ground when the mech turns. Then I can have it make a change and run the same sequence again. There's a whole set of tools and instructions for doing this stuff now.

<figure class="zerathon-shot">
  <a href="./silent-crown-december.webp"><img src="./silent-crown-december.webp" width="1600" height="900" loading="lazy" alt="Silent Crown in December with articulated feet, layered red and white armor and a dark rifle. Sana's 3D portrait sits beside the equipment slots."></a>
  <figcaption>December 17. Same pilot, same mech, same rifle. Considerably more ankle.</figcaption>
</figure>

And then there's the question of what happens when you put all of this together and actually play the game.

<figure class="zerathon-shot">
  <a href="./silent-crown-in-battle.webp"><img src="./silent-crown-in-battle.webp" width="1600" height="900" loading="lazy" alt="Silent Crown and a purple enemy Zerathon exchange fire at point-blank range beside a silo on Mars as squads of blue and red mechs close in."></a>
  <figcaption>December 17. Silent Crown, not quite fourteen seconds into the first round against Warden Bastion.</figcaption>
</figure>

So much for letting her shoot at things from a distance.

There are two battlefields now. On the second one, Boreal Iceworks, the mechs have to pick their way around crevasses and can get shot at all the way across a frozen lake. There's still quite a bit of work to do. In fact, while one instance of Codex was going back through the git history to get these screenshots, another was busy working on the game.

I think my favorite thing about going back to that first version is that I can tell you exactly which of those blue boxes grew up to be Silent Crown.
