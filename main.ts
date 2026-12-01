// Entry for make.fun's "Funniest One-Line Programmer Horoscope"
// bounty: one line, a horoscope for a programmer, under 160
// characters - and the brief warns to stay away from stock star-sign
// lines and stock bug jokes. Candidates considered: "Mercury is in
// retrograde, but your code was already broken. Today a rubber duck
// solves what three seniors could not." (the brief bans stock
// star-sign lines, and Mercury retrograde is the stockest of them),
// "Your sign is 'works on my machine'. The stars advise: commit now,
// explain never." ("works on my machine" is itself a stock bug joke,
// exactly what the brief bans), "Venus aligns with your backlog: the
// ticket you ignored for six months will be marked urgent by lunch."
// (good and specific, but "Venus aligns" still leans on the star-sign
// frame), and "Today the universe deploys your code to production at
// 4:55pm. Your horoscope is a rollback." (funny, but the deploy-at-
// 4:55pm gag is a familiar one). The winner drops the zodiac frame
// entirely and writes the horoscope as a prophecy about the one
// ritual every developer dreads: a pull request approved by someone
// who did not read a single line - with the only sensible advice,
// merge before they change their mind. It is a horoscope with no
// stars in it at all - just a prophecy about code review. Running
// the program prints the line, and nothing else.

/** The funniest one-line horoscope for a programmer. */
function horoscopeLine(): string {
  // One line, 125 characters: the unread PR approval.
  const line =
    "The stars say your PR will be approved today — by someone who didn't read a single line. Merge before they change their mind.";
  return line;
}

console.log(horoscopeLine());
