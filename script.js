document.addEventListener("DOMContentLoaded", function () {

  const slangDictionary = {

yapper: {
  meaning: "Someone who talks too much",
  tone: "Dismissive",
  example: "Stop being a yapper.",
  parent: "Stop talking excessively.",
},

"tapped in": {
  meaning: "Being aware of trends or social cues",
  tone: "Positive",
  example: "He’s really tapped in with the culture.",
  parent: "He is very aware of trends.",
},

cooked: {
  meaning: "Completely exhausted or mentally overwhelmed",
  tone: "Casual",
  example: "I’m so cooked after that test.",
  parent: "I am completely exhausted.",
},

"locked in": {
  meaning: "Being deeply obsessed or focused on something",
  tone: "Casual",
  example: "I’m locked in on this project.",
  parent: "I am fully focused.",
},

"social battery": {
  meaning: "Emotionally drained or socially tired",
  tone: "Casual",
  example: "After today, my social battery is gone.",
  parent: "I am socially exhausted.",
},

"67": {
  meaning: "Nonsensical slang term, especially among Gen Alpha",
  tone: "Street Slang, Meaningless",
  example: "Six-Seven Hahahaha!",
  parent: "(Filler Word) Hahahaha!",
},

delulu: {
  meaning: "Delusional in a humorous or self-aware way",
  tone: "Playful",
  example: "I’m being delulu about this crush.",
  parent: "I’m being unrealistic about this."
},

corecore: {
  meaning: "Chaotic or ironic internet culture mashups",
  tone: "Online",
  example: "That video is so corecore.",
  parent: "That content is very internet-styled and ironic."
},

"girl math": {
  meaning: "Justifying spending in a humorous way",
  tone: "Humorous",
  example: "It was basically free — girl math.",
  parent: "I justified the purchase in my head."
},

"boy math": {
  meaning: "Overanalyzing situations humorously",
  tone: "Humorous",
  example: "That explanation is pure boy math.",
  parent: "That reasoning is overly complicated."
},

"its giving": {
  meaning: "The vibe or impression something gives",
  tone: "Casual",
  example: "It’s giving main character.",
  parent: "It gives off that impression."
},

"hard launch": {
  meaning: "Publicly revealing a relationship",
  tone: "Casual",
  example: "They hard launched on Instagram.",
  parent: "They officially announced their relationship."
},

"soft launch": {
  meaning: "Hinting at a relationship without fully revealing it",
  tone: "Casual",
  example: "That post was a soft launch.",
  parent: "They subtly hinted at their relationship."
},

"beige flag": {
  meaning: "A neutral or mildly odd trait",
  tone: "Playful",
  example: "That’s such a beige flag.",
  parent: "That’s an odd but harmless trait."
},

"npc energy": {
  meaning: "Acting basic or predictable",
  tone: "Humorous",
  example: "That response had NPC energy.",
  parent: "That behavior was very predictable."
},

"side eye": {
  meaning: "Giving a look of judgment or suspicion",
  tone: "Casual",
  example: "I’m giving major side eye.",
  parent: "I am skeptical or disapproving."
},

aesthetic: {
  meaning: "Visually pleasing style or vibe",
  tone: "Positive",
  example: "Her room is so aesthetic.",
  parent: "Her room looks very nice."
},

"rent free": {
  meaning: "Something you keep thinking about",
  tone: "Casual",
  example: "That scene lives rent free in my mind.",
  parent: "I keep thinking about that."
},

"caught lacking": {
  meaning: "Unprepared or embarrassed",
  tone: "Negative",
  example: "I got caught lacking.",
  parent: "I was unprepared."
},

energy: {
  meaning: "The vibe someone gives off",
  tone: "Casual",
  example: "I like his energy.",
  parent: "I like his attitude."
},
    "caught in 4k": {
      meaning: "Caught with clear evidence",
      tone: "Humorous",
      example: "He got caught in 4K.",
      parent: "There is undeniable proof."
    },
    ghosted: {
      meaning: "Suddenly stopped responding",
      tone: "Negative",
      example: "They ghosted me.",
      parent: "They stopped replying without explanation."
    },
    pressed: {
      meaning: "Overly upset or bothered",
      tone: "Negative",
      example: "Why are you so pressed?",
      parent: "Why are you so upset?"
    },
    valid: {
      meaning: "Reasonable or acceptable",
      tone: "Positive",
      example: "That opinion is valid.",
      parent: "That opinion makes sense."
    },
    fr: {
      meaning: "Short for 'for real', meaning honestly or seriously",
      tone: "Casual",
      example: "That test was hard fr.",
      parent: "That test was honestly difficult."
    },
    lowkey: {
      meaning: "Secretly or mildly",
      tone: "Casual",
      example: "I lowkey like that song.",
      parent: "I kind of like that song."
    },
    w: {
      meaning: "A win or success",
      tone: "Positive",
      example: "That’s a W.",
      parent: "That is a success."
    },
    bruh: {
      meaning: "Expression of disbelief or frustration",
      tone: "Casual",
      example: "Bruh, no way.",
      parent: "I can’t believe that."
    },
    ick: {
      meaning: "A sudden feeling of disgust or disinterest",
      tone: "Negative",
      example: "That gave me the ick.",
      parent: "That made me uncomfortable."
    },
    slay: {
      meaning: "Doing something very well",
      tone: "Positive",
      example: "She slayed that presentation.",
      parent: "She did an excellent job."
    },
    bussin: {
      meaning: "Extremely good (usually food)",
      tone: "Positive",
      example: "This pizza is bussin.",
      parent: "This food tastes very good."
    },
    mid: {
      meaning: "Average or unimpressive",
      tone: "Judgmental",
      example: "That movie was mid.",
      parent: "That movie was not very good."
    },
    sus: {
      meaning: "Suspicious or questionable",
      tone: "Casual",
      example: "That sounds kinda sus.",
      parent: "That sounds suspicious."
    },
    aura: {
      meaning: "The cool, confident factor or vibe someone gives off",
      tone: "Casual",
      example: "That guy got aura.",
      parent: "That guy is cool."
    },
    rizz: {
      meaning: "Charisma or charm",
      tone: "Casual",
      example: "He’s got rizz.",
      parent: "He is very charming."
    },
    cap: {
      meaning: "A lie or something untrue",
      tone: "Casual",
      example: "That’s cap.",
      parent: "That is not true."
    },
    npc: {
      meaning: "Someone who lacks originality",
      tone: "Insulting",
      example: "Bro is an NPC.",
      parent: "They are acting very predictable."
    }
  };
  
  function getClosestMatch(input, dictionary) {
  let closest = null;
  let lowestDistance = Infinity;

  for (const key in dictionary) {
    const distance = levenshteinDistance(input, key);
    if (distance < lowestDistance) {
      lowestDistance = distance;
      closest = key;
    }
  }

  return lowestDistance <= 3 ? closest : null;
}

function levenshteinDistance(a, b) {
  const matrix = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

  function translateSlang() {
    const input = document.getElementById("slangInput").value.toLowerCase().trim();
    const resultDiv = document.getElementById("result");

    if (input === "") {
      resultDiv.innerHTML = "Please enter a word.";
      return;
    }

    if (slangDictionary[input]) {
      const word = slangDictionary[input];
      resultDiv.innerHTML = `
        <h3>${input}</h3>
        <p><strong>Meaning:</strong> ${word.meaning}</p>
        <p><strong>Tone:</strong> ${word.tone}</p>
        <p><strong>Example:</strong> ${word.example}</p>
        <p><strong>Parent Translation:</strong> ${word.parent}</p>
      `;
    } else {
      const suggestion = getClosestMatch(input, slangDictionary);

if (suggestion) {
  resultDiv.innerHTML = `
    <p>Slang not found.</p>
    <p>Did you mean 
      <strong style="cursor:pointer;color:#2563eb"
        onclick="document.getElementById('slangInput').value='${suggestion}'; translateSlang();">
        ${suggestion}
      </strong>?
    </p>
  `;
} else {
  resultDiv.innerHTML = "Slang not found. Try another word.";
}

    }
  }

  window.translateSlang = translateSlang;

  // ENTER key support
  document.getElementById("slangInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      translateSlang();
    }
  });

  // 🔥 AUTO-GENERATE SLANG LIST
  const slangList = document.getElementById("slangList");

  Object.keys(slangDictionary).forEach(word => {
    const li = document.createElement("li");
    li.textContent = word;
    slangList.appendChild(li);
  });

});

function toggleMode() {
  const body = document.body;
  const button = document.querySelector(".mode-toggle");

  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    button.textContent = "☀️ Light Mode";
  } else {
    button.textContent = "🌙 Dark Mode";
  }
}
function toggleUpdateLog() {
  document.getElementById("updateLog").classList.toggle("hidden");
}

const micBtn = document.getElementById("micBtn");
const slangInput = document.getElementById("slangInput");

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  console.error("SpeechRecognition not supported");
  micBtn.textContent = "🚫 Mic Unsupported";
  micBtn.disabled = true;
} else {
  const recognition = new SpeechRecognition();

  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;

  micBtn.addEventListener("click", () => {
    console.log("Mic clicked");
    recognition.start();
    micBtn.textContent = "🎙 Listening...";
  });

  recognition.onstart = () => {
    console.log("Mic started");
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    console.log("Heard:", transcript);

    slangInput.value = transcript.toLowerCase().trim();
    translateSlang();
  };

  recognition.onerror = (event) => {
    console.error("Mic error:", event.error);
    micBtn.textContent = "🎤";
  };

  recognition.onend = () => {
    console.log("Mic ended");
    micBtn.textContent = "🎤";
  };
}

