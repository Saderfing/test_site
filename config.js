/*
 * Study configuration – HCI project, group 7.
 * Everything that defines the experiment lives here: robots and their limits,
 * objects and places, the order of the steps in each session, the questionnaires,
 * the number of trials, the fading schedule and every text in French and English.
 * To change the protocol, edit this file only: app.js reads it and runs the steps in order.
 *
 * Texts: a value written { fr: "...", en: "..." } is shown in the language chosen with the
 * FR / EN button. Answers are stored as language-independent values (the "value" of an option,
 * or a number), so French and English sessions can be analysed together.
 */
window.STUDY_CONFIG = {
  version: "0.2.0",
  defaultLanguage: "fr",

  // ---------------------------------------------------------------------------
  // Conditions (2x2). The experimenter chooses one on the setup screen.
  // ---------------------------------------------------------------------------
  conditions: [
    { id: "env-constant",   presentation: "environment", pacing: "constant", label: { fr: "Centré environnement, constant", en: "Environment-centric, constant" } },
    { id: "env-fading",     presentation: "environment", pacing: "fading",   label: { fr: "Centré environnement, fading",   en: "Environment-centric, fading" } },
    { id: "robot-constant", presentation: "robot",       pacing: "constant", label: { fr: "Centré robot, constant",         en: "Robot-centric, constant" } },
    { id: "robot-fading",   presentation: "robot",       pacing: "fading",   label: { fr: "Centré robot, fading",           en: "Robot-centric, fading" } }
  ],

  // Environment-centric labels: "task" = only on the object and place of the current task,
  // "all" = on every object and place that has a limit. Robot sheets always show all limits.
  environmentLabels: "task",

  // ---------------------------------------------------------------------------
  // Properties. kind "object" = a property of an object, kind "place" = a place.
  // "cannot" lists the robots that cannot handle it (scenario A of the group).
  // "label" is shown on environment labels and task chips, "robotText" on robot sheets.
  // ---------------------------------------------------------------------------
  properties: {
    fragile:   { kind: "object", cannot: ["A"],      label: { fr: "Fragile", en: "Fragile" },               robotText: { fr: "manipuler les objets fragiles", en: "handle fragile objects" } },
    liquid:    { kind: "object", cannot: ["A", "B"], label: { fr: "Liquide", en: "Liquid" },                robotText: { fr: "transporter des liquides", en: "carry liquids" } },
    metal:     { kind: "object", cannot: ["B"],      label: { fr: "Métal", en: "Metal" },                   robotText: { fr: "manipuler les objets en métal", en: "handle metal objects" } },
    large:     { kind: "object", cannot: ["C"],      label: { fr: "Grand", en: "Large" },                   robotText: { fr: "manipuler les grands objets", en: "handle large objects" } },
    highShelf: { kind: "place",  cannot: ["A"],      label: { fr: "Étagère haute", en: "High shelf" },      robotText: { fr: "atteindre l'étagère haute", en: "reach the high shelf" } },
    narrow:    { kind: "place",  cannot: ["B"],      label: { fr: "Passage étroit", en: "Narrow passage" }, robotText: { fr: "passer par le passage étroit", en: "go through the narrow passage" } },
    redZone:   { kind: "place",  cannot: ["C"],      label: { fr: "Zone rouge", en: "Red zone" },           robotText: { fr: "entrer dans la zone rouge", en: "enter the red zone" } },
    platform:  { kind: "place",  cannot: ["C"],      label: { fr: "Plateforme haute", en: "Upper platform" }, robotText: { fr: "monter sur la plateforme haute", en: "go up to the upper platform" } }
  },

  robots: [
    { id: "A", name: { fr: "Robot A", en: "Robot A" }, color: "#2E7D8C" },
    { id: "B", name: { fr: "Robot B", en: "Robot B" }, color: "#7A5C99" },
    { id: "C", name: { fr: "Robot C", en: "Robot C" }, color: "#B07A24" }
  ],

  // Objects: "props" are keys of properties above. "shape" picks the 3D model in scene.js.
  objects: [
    { id: "vase",     props: ["fragile"],           shape: "vase",     name: { fr: "Vase en verre", en: "Glass vase" } },
    { id: "bowl",     props: ["fragile"],           shape: "bowl",     name: { fr: "Bol en céramique", en: "Ceramic bowl" } },
    { id: "toolbox",  props: ["metal"],             shape: "toolbox",  name: { fr: "Boîte à outils", en: "Toolbox" } },
    { id: "pipe",     props: ["metal"],             shape: "pipe",     name: { fr: "Tuyau en acier", en: "Steel pipe" } },
    { id: "jug",      props: ["liquid"],            shape: "jug",      name: { fr: "Bidon d'eau", en: "Water jug" } },
    { id: "paint",    props: ["liquid", "metal"],   shape: "paint",    name: { fr: "Pot de peinture", en: "Paint can" } },
    { id: "crate",    props: ["large"],             shape: "crate",    name: { fr: "Caisse en bois", en: "Wooden crate" } },
    { id: "plant",    props: ["large"],             shape: "plant",    name: { fr: "Grande plante en pot", en: "Big plant pot" } },
    { id: "lamp",     props: ["fragile", "metal"],  shape: "lamp",     name: { fr: "Lampe en métal à abat-jour en verre", en: "Metal lamp with glass shade" } },
    { id: "oil",      props: ["fragile", "liquid"], shape: "bottle",   name: { fr: "Bouteille d'huile en verre", en: "Glass bottle of oil" } },
    { id: "cabinet",  props: ["large", "metal"],    shape: "cabinet",  name: { fr: "Armoire en métal", en: "Metal cabinet" } },
    { id: "barrel",   props: ["large", "metal"],    shape: "barrel",   name: { fr: "Fût en métal", en: "Metal barrel" } },
    { id: "mirror",   props: ["fragile", "large"],  shape: "mirror",   name: { fr: "Grand miroir", en: "Large mirror" } },
    { id: "showcase", props: ["fragile", "large"],  shape: "showcase", name: { fr: "Vitrine en verre", en: "Glass display case" } },
    { id: "carton",   props: [],                    shape: "carton",   name: { fr: "Carton", en: "Cardboard box" } },
    { id: "books",    props: [],                    shape: "books",    name: { fr: "Pile de livres", en: "Stack of books" } },
    { id: "bin",      props: [],                    shape: "bin",      name: { fr: "Bac en plastique", en: "Plastic bin" } }
  ],

  // Destinations. Places without props are neutral.
  places: [
    { id: "table",    props: [],            name: { fr: "Table de travail", en: "Work table" } },
    { id: "cart",     props: [],            name: { fr: "Chariot de livraison", en: "Delivery cart" } },
    { id: "floor",    props: [],            name: { fr: "Zone au sol", en: "Floor area" } },
    { id: "shelf",    props: ["highShelf"], name: { fr: "Étagère haute", en: "High shelf" } },
    { id: "passage",  props: ["narrow"],    name: { fr: "Passage étroit", en: "Narrow passage" } },
    { id: "redzone",  props: ["redZone"],   name: { fr: "Zone rouge", en: "Red zone" } },
    { id: "platform", props: ["platform"],  name: { fr: "Plateforme haute", en: "Upper platform" } }
  ],

  // ---------------------------------------------------------------------------
  // Trials. Tasks are generated from all object x place pairs where exactly one robot
  // can do the task (so chance level is 1/3). Sets are drawn without overlap for
  // training, immediate test and delayed test, balanced on the correct robot.
  // The draw is seeded with the participant code, so session 2 finds the same sets.
  // ---------------------------------------------------------------------------
  trials: {
    training: 24,
    testImmediate: 12,
    testDelayed: 12,
    // Short version for demos and pilots (experimenter option).
    demo: { training: 6, testImmediate: 3, testDelayed: 3 },
    // Fading: 1 = display shown, 0 = hidden, spread over the training trials.
    // Default (24 trials): 8 with display, 8 alternating, 8 without.
    // With another number of trials (short version) the list is stretched to fit.
    fadingSchedule: [1,1,1,1,1,1,1,1, 1,0,1,0,1,0,1,0, 0,0,0,0,0,0,0,0],
    feedbackMs: 1600
  },

  // Optional: URL of a web endpoint that receives each session record as JSON (POST).
  // Leave empty to keep data only in this browser (export it from the experimenter page).
  // See README for a Google Apps Script that writes to a Google Sheet.
  remoteEndpoint: "",

  // ---------------------------------------------------------------------------
  // Texts shown to participants.
  // ---------------------------------------------------------------------------
  texts: {
    consent: {
      title: { fr: "Information et consentement", en: "Information and consent" },
      body: {
        fr: [
          "Cette étude fait partie d'un projet de master en interaction humain-machine (Grenoble). Vous allez utiliser une simulation 3D simple d'une pièce dans laquelle trois robots peuvent déplacer des objets.",
          "L'étude comporte deux sessions à environ une semaine d'intervalle. Chaque session dure environ 15 à 20 minutes.",
          "Nous enregistrons vos réponses, vos choix et vos temps de réponse. Nous n'enregistrons pas votre nom : vous êtes identifié·e uniquement par un code. Vous pouvez arrêter à tout moment sans avoir à vous justifier.",
          "Les données servent uniquement à ce projet de cours et seront supprimées à la fin du projet."
        ],
        en: [
          "This study is part of a master's project in Human-Computer Interaction (Grenoble). You will use a simple 3D simulation of a room in which three robots can carry objects.",
          "The study has two sessions about one week apart. Each session takes about 15 to 20 minutes.",
          "We record your answers, your choices and your response times. We do not record your name: you are identified only by a participant code. You can stop at any time without giving a reason.",
          "The data are used only for this course project and are deleted at the end of the project."
        ]
      },
      checkbox: { fr: "J'ai lu ces informations et j'accepte de participer.", en: "I have read this information and I agree to take part." }
    },
    instructions: {
      title: { fr: "Votre tâche", en: "Your task" },
      common: {
        fr: [
          "Dans cette pièce, des objets doivent être déplacés vers différents endroits par trois robots : le robot A, le robot B et le robot C.",
          "Les robots n'ont pas tous les mêmes capacités : certains ne peuvent pas manipuler certains objets ou ne peuvent pas aller à certains endroits.",
          "Pour chaque tâche, un objet et sa destination sont mis en évidence. Choisissez le robot qui peut faire la tâche, en cliquant sur lui ou sur son bouton.",
          "Après chaque choix, vous verrez si c'était juste."
        ],
        en: [
          "In this room, objects must be moved to different places by three robots: Robot A, Robot B and Robot C.",
          "The robots do not all have the same abilities: some cannot handle certain objects or cannot go to certain places.",
          "For each task, one object and its destination are highlighted. Choose the robot that can do the task by clicking on it or on its button.",
          "After each choice you will see whether it was right."
        ]
      },
      environment: { fr: "Pendant cette partie, des étiquettes sur les objets et les lieux indiquent quels robots ne peuvent pas s'en occuper.", en: "During this part, labels on the objects and places show which robots cannot handle them." },
      robot: { fr: "Pendant cette partie, une fiche sous chaque robot indique ce que ce robot ne peut pas faire.", en: "During this part, a sheet below each robot lists what this robot cannot do." },
      fading: { fr: "Cette aide s'affichera de moins en moins souvent au fil des tâches.", en: "The help will be shown less and less often as you progress." }
    },
    familiarisation: {
      title: { fr: "Prise en main", en: "Getting used to the room" },
      body: {
        fr: [
          "Faites glisser avec la souris pour tourner autour de la pièce. Utilisez la molette pour zoomer. Le bouton « Recentrer la vue » remet la caméra en place.",
          "Faisons deux tâches d'essai. Pour celles-ci, le robot à choisir est indiqué dans la tâche."
        ],
        en: [
          "Drag with the mouse to turn around the room. Use the mouse wheel to zoom. The \"Reset view\" button brings the camera back.",
          "Let's try two practice tasks. For these, the robot to choose is given in the task."
        ]
      }
    },
    testImmediate: {
      title: { fr: "Partie suivante", en: "Next part" },
      body: {
        fr: [
          "Refaites maintenant la même tâche, cette fois sans aucune aide affichée et sans indication de réussite.",
          "Répondez du mieux que vous pouvez, même si vous n'êtes pas sûr·e."
        ],
        en: [
          "Now do the same task again, this time without any help display and without feedback.",
          "Answer as well as you can, even if you are not sure."
        ]
      }
    },
    welcome2: {
      title: { fr: "Bon retour", en: "Welcome back" },
      body: {
        fr: [
          "Merci d'être revenu·e pour la deuxième session.",
          "Vous allez faire le même type de tâche que la dernière fois, sans aide affichée et sans indication de réussite. Répondez du mieux que vous pouvez, même si vous n'êtes pas sûr·e."
        ],
        en: [
          "Thank you for coming back for the second session.",
          "You will do the same kind of task as last time, without any help display and without feedback. Answer as well as you can, even if you are not sure."
        ]
      }
    },
    end1: {
      title: { fr: "Fin de la première session", en: "End of the first session" },
      body: {
        fr: [
          "Merci ! Cette session est terminée.",
          "Revenez pour la deuxième session dans environ une semaine. D'ici là, merci de ne rien noter au sujet des robots."
        ],
        en: [
          "Thank you! This session is over.",
          "Please come back for the second session in about one week. Please do not write down anything about the robots in the meantime."
        ]
      }
    },
    debriefing: {
      title: { fr: "À propos de cette étude", en: "About this study" },
      body: {
        fr: [
          "Merci pour votre participation. Voici le véritable objectif de l'étude.",
          "Nous étudions comment la façon de présenter les capacités des robots pendant l'entraînement (sur les objets et les lieux, ou sur une fiche par robot ; toujours affichée ou retirée progressivement) influence ce que les gens apprennent et retiennent encore une semaine plus tard.",
          "Le test juste après l'entraînement n'était volontairement pas annoncé, pour que vous n'essayiez pas de mémoriser les règles exprès. C'est pour cela que nous ne vous en avions pas parlé avant.",
          "Si vous avez une question, ou si vous souhaitez que vos données soient supprimées, adressez-vous à l'expérimentateur en donnant votre code."
        ],
        en: [
          "Thank you for taking part. Here is the real aim of the study.",
          "We study how the way robot abilities are presented during training (on the objects and places, or on a sheet per robot; always shown or gradually removed) affects what people learn and still remember a week later.",
          "The test right after the training was not announced on purpose, so that you would not try to memorise the rules deliberately. This is why we did not tell you about it beforehand.",
          "If you have any question, or if you want your data to be removed, tell the experimenter and give your participant code."
        ]
      }
    },
    end2: {
      title: { fr: "Merci", en: "Thank you" },
      body: {
        fr: ["L'étude est terminée. Vous pouvez prévenir l'expérimentateur."],
        en: ["The study is over. You can tell the experimenter that you have finished."]
      }
    }
  },

  // ---------------------------------------------------------------------------
  // Questionnaires. Item types: "choice" (one option), "likert" (1..points),
  // "tlx" (21-point NASA-TLX scale, stored 0..100 in steps of 5), "text", "number".
  // Choice options: { value, fr, en } – the value is what is stored.
  // Set "enabled: false" on a questionnaire or an item to skip it.
  // ---------------------------------------------------------------------------
  questionnaires: {
    demographics: {
      title: { fr: "À propos de vous", en: "About you" },
      items: [
        { id: "age", type: "choice", required: true, label: { fr: "Âge", en: "Age" },
          options: [
            { value: "18-24", fr: "18–24 ans", en: "18–24" },
            { value: "25-34", fr: "25–34 ans", en: "25–34" },
            { value: "35-44", fr: "35–44 ans", en: "35–44" },
            { value: "45-54", fr: "45–54 ans", en: "45–54" },
            { value: "55+",   fr: "55 ans ou plus", en: "55 or more" }
          ] },
        { id: "education_level", type: "choice", required: true, label: { fr: "Niveau d'études (diplôme le plus élevé)", en: "Education level (highest degree)" },
          options: [
            { value: "brevet", fr: "Brevet", en: "Brevet (end of middle school)" },
            { value: "bac",    fr: "Bac",    en: "Bac (high school diploma)" },
            { value: "bac+1",  fr: "Bac +1", en: "Bac +1" },
            { value: "bac+2",  fr: "Bac +2", en: "Bac +2" },
            { value: "bac+3",  fr: "Bac +3", en: "Bac +3 (bachelor's)" },
            { value: "bac+4",  fr: "Bac +4", en: "Bac +4" },
            { value: "bac+5",  fr: "Bac +5", en: "Bac +5 (master's)" },
            { value: "bac+6",  fr: "Bac +6", en: "Bac +6" },
            { value: "bac+7",  fr: "Bac +7", en: "Bac +7" },
            { value: "bac+8",  fr: "Bac +8", en: "Bac +8 (PhD)" }
          ] },
        { id: "field", type: "text", required: false, label: { fr: "Domaine d'études ou de travail (optionnel)", en: "Field of study or work (optional)" } },
        { id: "exp_robotics", type: "likert", points: 5, required: true,
          label: { fr: "Expérience avec les robots ou la robotique", en: "Experience with robots or robotics" },
          anchors: { fr: ["Aucune", "Beaucoup"], en: ["None", "A lot"] } },
        { id: "exp_games", type: "likert", points: 5, required: true,
          label: { fr: "À quelle fréquence jouez-vous à des jeux vidéo en 3D ?", en: "How often do you play 3D video games?" },
          anchors: { fr: ["Jamais", "Tous les jours"], en: ["Never", "Every day"] } },
        { id: "exp_simulation", type: "likert", points: 5, required: true,
          label: { fr: "Expérience avec des logiciels 3D ou des simulations", en: "Experience with 3D software or simulations" },
          anchors: { fr: ["Aucune", "Beaucoup"], en: ["None", "A lot"] } },
        { id: "exp_hri", type: "likert", points: 5, required: true,
          label: { fr: "Expérience de travail ou d'interaction avec de vrais robots", en: "Experience working or interacting with real robots" },
          anchors: { fr: ["Aucune", "Beaucoup"], en: ["None", "A lot"] } }
      ]
    },
    nasa_tlx: {
      title: { fr: "À propos de la partie entraînement", en: "About the training part" },
      intro: { fr: "Pensez à la première partie de cette session, quand vous attribuiez les tâches aux robots avec une indication de réussite. Évaluez chaque élément.", en: "Think about the first part of this session, when you assigned tasks to the robots with feedback. Rate each item." },
      items: [
        { id: "mental", type: "tlx", required: true, label: { fr: "Exigence mentale : quelle a été l'exigence mentale de la tâche ?", en: "Mental demand: how mentally demanding was the task?" }, anchors: { fr: ["Très faible", "Très élevée"], en: ["Very low", "Very high"] } },
        { id: "physical", type: "tlx", required: true, label: { fr: "Exigence physique : quelle a été l'exigence physique de la tâche ?", en: "Physical demand: how physically demanding was the task?" }, anchors: { fr: ["Très faible", "Très élevée"], en: ["Very low", "Very high"] } },
        { id: "temporal", type: "tlx", required: true, label: { fr: "Exigence temporelle : à quel point vous êtes-vous senti(e) pressé(e) par le rythme de la tâche ?", en: "Temporal demand: how hurried or rushed was the pace of the task?" }, anchors: { fr: ["Très faible", "Très élevée"], en: ["Very low", "Very high"] } },
        { id: "performance", type: "tlx", required: true, label: { fr: "Performance : dans quelle mesure avez-vous réussi à faire ce qui vous était demandé ?", en: "Performance: how successful were you in doing what you were asked to do?" }, anchors: { fr: ["Parfaite", "Échec"], en: ["Perfect", "Failure"] } },
        { id: "effort", type: "tlx", required: true, label: { fr: "Effort : à quel point avez-vous dû travailler pour atteindre votre niveau de performance ?", en: "Effort: how hard did you have to work to reach your level of performance?" }, anchors: { fr: ["Très faible", "Très élevé"], en: ["Very low", "Very high"] } },
        { id: "frustration", type: "tlx", required: true, label: { fr: "Frustration : à quel point vous êtes-vous senti(e) peu sûr(e) de vous, découragé(e), irrité(e), stressé(e) ou agacé(e) ?", en: "Frustration: how insecure, discouraged, irritated, stressed or annoyed were you?" }, anchors: { fr: ["Très faible", "Très élevée"], en: ["Very low", "Very high"] } }
      ]
    },
    post_test: {
      title: { fr: "À propos de la partie que vous venez de faire", en: "About the part you just did" },
      intro: { fr: "Pensez aux tâches que vous venez de faire sans aide.", en: "Think about the tasks you just did without help." },
      items: [
        { id: "confidence", type: "likert", points: 7, required: true, label: { fr: "À quel point êtes-vous sûr(e) de vos réponses ?", en: "How confident are you in your answers?" }, anchors: { fr: ["Pas du tout", "Complètement"], en: ["Not at all", "Completely"] } },
        { id: "difficulty", type: "likert", points: 7, required: true, label: { fr: "À quel point était-ce difficile ?", en: "How difficult was it?" }, anchors: { fr: ["Très facile", "Très difficile"], en: ["Very easy", "Very difficult"] } },
        // Proposed by the group, not decided yet: set enabled to true to use it.
        { id: "understanding", type: "likert", points: 7, required: true, enabled: false, label: { fr: "À quel point pensez-vous avoir compris ce que chaque robot peut faire ?", en: "How well do you think you understand what each robot can do?" }, anchors: { fr: ["Pas du tout", "Complètement"], en: ["Not at all", "Completely"] } }
      ]
    },
    final: {
      title: { fr: "Dernières questions", en: "Last questions" },
      items: [
        { id: "rehearsal", type: "choice", required: true, label: { fr: "Entre les deux sessions, avez-vous repensé aux capacités des robots ou les avez-vous révisées ?", en: "Between the two sessions, did you think about or rehearse the robots' abilities?" },
          options: [
            { value: "not_at_all", fr: "Pas du tout", en: "Not at all" },
            { value: "a_little",   fr: "Un peu", en: "A little" },
            { value: "quite_a_lot", fr: "Assez souvent", en: "Quite a lot" }
          ] },
        { id: "notes", type: "choice", required: true, label: { fr: "Avez-vous noté quelque chose au sujet des robots ?", en: "Did you write anything down about the robots?" },
          options: [ { value: "no", fr: "Non", en: "No" }, { value: "yes", fr: "Oui", en: "Yes" } ] },
        { id: "expected_test", type: "choice", required: true, label: { fr: "Lors de la première session, vous attendiez-vous à un test sans aide après l'entraînement ?", en: "In the first session, did you expect a test without help after the training?" },
          options: [ { value: "no", fr: "Non", en: "No" }, { value: "suspected", fr: "Je m'en doutais", en: "I suspected it" }, { value: "yes", fr: "Oui", en: "Yes" } ] },
        { id: "strategy", type: "text", required: false, label: { fr: "Comment avez-vous essayé de retenir quel robot pouvait faire quoi ? (optionnel)", en: "How did you try to remember which robot could do what? (optional)" } },
        { id: "comments", type: "text", required: false, label: { fr: "Un autre commentaire ? (optionnel)", en: "Any other comment? (optional)" } }
      ]
    }
  },

  // ---------------------------------------------------------------------------
  // Protocol: the steps of each session, in order. Step types:
  //   consent, questionnaire, instructions, info, practice, trials, end.
  // "trials" steps: phase (name stored in the data), count (key of trials above),
  //   display ("condition" = as the condition says, false = never), feedback (true/false).
  // ---------------------------------------------------------------------------
  protocol: {
    1: [
      { id: "consent",         type: "consent" },
      { id: "demographics",    type: "questionnaire", questionnaire: "demographics" },
      { id: "instructions",    type: "instructions" },
      { id: "familiarisation", type: "practice" },
      { id: "training",        type: "trials", phase: "training", count: "training", display: "condition", feedback: true },
      { id: "test_intro",      type: "info", text: "testImmediate" },
      { id: "test_immediate",  type: "trials", phase: "test_immediate", count: "testImmediate", display: false, feedback: false },
      { id: "nasa_tlx",        type: "questionnaire", questionnaire: "nasa_tlx" },
      { id: "post_test_1",     type: "questionnaire", questionnaire: "post_test" },
      { id: "end",             type: "end", text: "end1" }
    ],
    2: [
      { id: "welcome",         type: "info", text: "welcome2" },
      { id: "test_delayed",    type: "trials", phase: "test_delayed", count: "testDelayed", display: false, feedback: false },
      { id: "post_test_2",     type: "questionnaire", questionnaire: "post_test" },
      { id: "final",           type: "questionnaire", questionnaire: "final" },
      { id: "debriefing",      type: "info", text: "debriefing" },
      { id: "end",             type: "end", text: "end2" }
    ]
  }
};
