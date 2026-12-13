# FINAL PROJECT - JOURNAL ENTRIES

### WEDNESDAY | NOVEMBER 18, 2026

This week was the first week of our final Projects and the beginning of the process to completing to those. Although I hadn’t actually started coding this week, my goal was to start brainstorming ideas and at least decide on an idea for my project.

This process looked like a very quick diagram in my sketchbook which was just me writing down any idea I thought of. One thing that really stuck with me was Mini game’s and those simple games that I would play as a kid. With P5 and JS being new to me, my goal really is to just showcase everything i’ve learnt this semester, and although simple, I thought a mini game definitely has potential to achieve that. I moved from my book and just started scrolling through a few mini game websites. I recognised a few and also didn’t recognise some. One that jumped out to me however was a Memory Match the pair game so I started searching some variations of those games and just seeing what was out there, and I thought this was something I could create.

With that in my mind, I then started looking back on all my Prototypes and Challenges, and imagined how I could take aspects of each to form my game. I thought this would be a solid approach because there was actually some decent things I made which I was proud of, and I also knew some code was similar to what I’d need to use for this. I knew Arrays and Events will be play a big role in this code so I spent extra time going through those Prototypes again. Arrays was definitely a concern of mine as I wasn’t overly confident with them from the week we learnt them in class. I think over the next week I’ll start just doing a bunch of exercises on W3Schools which I found recently, and practice Arrays plus some others.

Once I got my idea and fleshed out a rough of idea of what I thought the code would look like, I thought about the user-experience and what that might look for the user. From the memory match games I played, there was one that felt very chaotic and over-graphical in my opinion, which was something I didn’t enjoy. I thought about creating an opposite of this, aiming to achieve a memory match game that felt calming and looked tranquil. When I thought of tranquility I immediately thought of a project I did last year in University for my Digital Media Studio Class. This project was an iconography design project which essentially asked us to use HTML create a site that displays our icons within a visually and acoustically cohesive system to convey a theme, while utilising multiple other functions like mouseHover and click. Tranquil was my theme for this. I then realised I could actually repurpose my icons for my game, and use them as the cards - I think that whole visual system is something I actually want to use so that’ll hopefully work out great. 

Other than a brainstorm, some research and looking back through previous works, that was basically everything I focused on this week. I’m really happy with what I’ve landed on and think it could turn out really good. Going into next week i’ll do some practices on the stuff we've learnt and hopefully make a start on coding!

![Image of sketchbook Brainstorm](FINAL-PROJECT/FINAL/assets/images/W1)

![Image of Icons from Preivous Assignment](FINAL-PROJECT/FINAL/assets/images/W1)
[View my Digital Media Studio icon project](https://msernio.github.io/dms1_A2_Mark/)

### WEDNESDAY | NOVEMBER 25, 2026

This week was not as productive as I would have liked, unfortunately still not starting my code. With the semester comig to an end, I ahve a range of projects due, one that was due end of this week that requires a lot of time so I had to put this project and my other 2 on hold. 

In terms of the progress I made this week, I did fortunately get to do some of the practice exceirses I spoke about last week on Arrays and also ended up doing to some stuff on Loops too as I figured they will be needed for the game too. W3School was the platform I used as it's what we've used in the past at my Univsersity back in Australia for HTML and CSS. I actually found going through the practices very beneficial because although we did a lot of it in class, it was good to use it in a situation outside of the Challenges and Prototypes. One thing I wish the exersises did was get you to write the code from scratch instead of fill in the blanks, regardless it was still usefull and I do now feel more condifent with Arrays and Loops as well, so going into making my code I think those parts will be easier than what I initially anticipated, but I guess I won't know until I start it.

Going into next week, it will only be busier with my workload as I am going away for 5 days. So the below are my 3 goals that I've made to help breakdown what I need to do and where I want to be at by my presentation in class on the 2nd. 

    - Have a working prototype that can perform the basic function of the game.
    - Have the basic visual design implemented to build on going into the following week.
    - Create Powerpoint Presentation for Class.

Although broad, this should help give me a clear indication of what needs to be done. I usually prefer to break it down into actual itemeised things to be done, such as, create canvas, make array, build card draw function, etc, but because I don't know exactly what ill need in the code yet, I will develop that once I've started. 

![Image of W3Schools Excersise](FINAL-PROJECT/FINAL-PROJECT/assets/images/W2)


### WEDNESDAY | DECEMBER 2, 2026

This week was a very productive week. I finally started coding, and this was also the week of my class presentation, so it was a busy one. After being away for majority of the week, I was bit nervous about how far behind I was, but my main goal was to get a working version of the game that could complete the core function of the game. That basically meant the grid of cards that you can click, and the flipping and matching functionality. 

When it came to starting the code, I started small and built my way up. I began with just the cards array and a createCard() function that returns the card object, then drew eight plain squares on the canvas - The array's excersies I did last week actually helped with this. Getting the spacing took longer than I expected and I was really struggling to work out the maths for it. I intially had 8 rectangles with a letter on them as the 'flipped content' which I got spaced somewhat ok, but then I remembered the icons that I was using were square, so I had restart and it just wasn't working, so I asked Claud.AI to write the positions for 8 evenly spaced sqaures and inputted them that way, which made that part significantly faster. Then I swapped the letters for images of the icons a little later.

Once the cards showed up, I moved on to the flip function. It's the same idea as my toggle squares from a previous prototype in the Semester which was where a click of one square would flip a flag and then the draw function checks that flag a decides what to show. Due to this prototype, writiing the isInsideCard() function was easier because I already had the same four-edge check from that prototype.

The part I struggled with the most was creating the function to compare 2 selected cards. A memory game has to remember what just happened, so I needed variables for the first pick, then the second pick. I used the setTimeout function to flip wrong pairs back after 1 second, like I did with my Fortune Orb prototype and the shaking function. When I made the first test of the function, matching pairs would disappear instantly which I didn't like because the user wouldn't be able to see the second card the flipped. I fixed this by also using a timer. I then found a glitch when testing the timer however. So if I matched a pair, the code would recognise them as a match, but if I clicked a third card while the pair was still showing, that third card would dissappear with the first card selected instead of the second card. It took me a second to figure it out but I realsied the third card was overwriting the second pick before the timer finsihed. This is when I created the 'locked' flag which was something I was very proud of. This flag would basically recognise when two picks were selected and would prevent the user from turning any other cards until the Timer would run out.

Finally, I made my presentation slides. Writing out the genesis, practice and analysis parts all of which consisted of the above plus more. Going into next week, I want to add some feedback to the game so it feels more alive and polished. The features I want to add are a shuffle so the pairs aren't side by side, a shake when you get a pair wrong, as well as a responsive background that flashes a colour depending on if the pair is right or wrong. 

[Screenshot: the grid of cards with one pair flipped. Caption: first working version with the flip and match logic.]
![First working version with the flip and match logic](FINAL-PROJECT/FINAL-PROJECT/assets/images/W3)


### WEDNESDAY | DECEMBER 9, 2026

This week was great in terms of productiveness. The main goal was to polish up the a basic functioning game into one that felt more finished and refined. The core logic was done already from last week, so I focused on creating functions such as shuffling, background colour feedback and shaking cards depending on if the pair was correct or not.

So the first thing I did was the shuffle, because that was necessary feature for me that I thought was achievable with what I know and a great way make the game more realsitic. I learnt that you can shuffle by swapping values between cards, not the positions, using a spare variable which I called temp. I'm also pretty sure this was the first time I used a counting for loop with i (outside of the ones we did in class), which I used because I needed each card's position number and not just each card. It was actually a good lesson in why for...of isn't always the right loop which is what I have normally used. 

My next focus was adding Feedback to the User's experience. So first I did the shake. I wanted a wrong pair to feel wrong to the user, so I added the shake. For the logic of this, I adopted a similar approach to what I used for my Fortune Orb prototype which was a flag, a randomised sideways offset, and then a timer to turn it off. It took me a while to get it working because I was working out the offset in the wrong place and never actually using it because I never added it to the card's x position when drawing. I feel like made many of these simple mistakes because I would get lost in ensuring the actual functions were written right. 

Once this was done, I did the background responsiveness. So when a correct pair was matched, the background would quickly flash green, and when an incorrect pair was made, it would flash red, giving the user visual cues to their action. Again silly mistake, but a typo in my flag (matchign) broke the whole game which took me 10 minutes to figure out, so simple mistakes added to the challenge of it. The console is really helpful for situations like this though so I just traced the issue back that way. 

Once these were done, I was much happier with what I had going. I did have to make some decisions though on what I couldn't do with the time I had. I'd planned to do a play-again button one the cards were all matched as well as flip animation. I think the flip animation would have been my biggest challenge with my current knowledge of js and would've just been too difficult with other deadlines and work, so I chose to leave them out. This would be a feature going forward however, as I feel it would make the cards feel more real and like actual cards. 

Looking back at the whole project and this semester, I really enjoyed this class and learning p5.js. I think my biggest takeaway was how much you can actually build from small pieces, and although I struggled at many points, I learnt a lot which I will take with me going forward. I came into this with JS being pretty new to me, so my goal was really showcase all the stuff I ad learnt, and I feel I have done that in this prototype and throughout the semester.

![Background Feedback for a wrong pair](FINAL-PROJECT/FINAL-PROJECT/assets/images/W4_1)
![Background Feedback for a correct pair](FINAL-PROJECT/FINAL-PROJECT/assets/images/W4_2)
![Final Look of Mini Game](FINAL-PROJECT/FINAL/assets/images/W4_3)







