// Every image the template uses, cropped from the Leona design and hosted at http://localhost:3000/leona.
// For offline builds, download them into assets/images and switch to { uri: 'http://localhost:3000/leona/<file>' }.

/** A bundled `require()` asset or a remote image. */
export type ImageAsset = number | { uri: string };

export const images = {
  welcomeHero: { uri: 'http://localhost:3000/leona/welcome-hero.jpg' },
  logo: { uri: 'http://localhost:3000/leona/logo-lioness.png' },
  avatar: { uri: 'http://localhost:3000/leona/avatar-frieda.png' },
  stepsMap: { uri: 'http://localhost:3000/leona/steps-map.jpg' },
  programHeader: { uri: 'http://localhost:3000/leona/program-header.jpg' },
  programBackBiceps: { uri: 'http://localhost:3000/leona/program-back-biceps.jpg' },

  catWarmUp: { uri: 'http://localhost:3000/leona/cat-warm-up.jpg' },
  catCardio: { uri: 'http://localhost:3000/leona/cat-cardio.jpg' },
  catWeightlifting: { uri: 'http://localhost:3000/leona/cat-weightlifting.jpg' },
  catCrossfit: { uri: 'http://localhost:3000/leona/cat-crossfit.jpg' },
  catStamina: { uri: 'http://localhost:3000/leona/cat-stamina.jpg' },
  catMeditation: { uri: 'http://localhost:3000/leona/cat-meditation.jpg' },

  goalGrowMuscles: { uri: 'http://localhost:3000/leona/goal-grow-muscles.jpg' },
  goalBuildStamina: { uri: 'http://localhost:3000/leona/goal-build-stamina.jpg' },
  goalLoseWeight: { uri: 'http://localhost:3000/leona/goal-lose-weight.jpg' },
  goalInnerPeace: { uri: 'http://localhost:3000/leona/goal-inner-peace.jpg' },

  exPullUps: { uri: 'http://localhost:3000/leona/ex-pull-ups.jpg' },
  exReverseFlyers: { uri: 'http://localhost:3000/leona/ex-reverse-flyers.jpg' },
  exRearDeltPull: { uri: 'http://localhost:3000/leona/ex-rear-delt-pull.jpg' },
  exBentOverRows: { uri: 'http://localhost:3000/leona/ex-bent-over-rows.jpg' },
  exBarbellDeadlift: { uri: 'http://localhost:3000/leona/ex-barbell-deadlift.jpg' },
  exBarbellCurls: { uri: 'http://localhost:3000/leona/ex-barbell-curls.jpg' },
  exLegRaises: { uri: 'http://localhost:3000/leona/ex-leg-raises.jpg' },

  foodPancakes: { uri: 'http://localhost:3000/leona/food-pancakes.jpg' },
  foodPancakesHero: { uri: 'http://localhost:3000/leona/food-pancakes-hero.jpg' },
  foodMashedEggs: { uri: 'http://localhost:3000/leona/food-mashed-eggs.jpg' },
  foodFriedChickenRice: { uri: 'http://localhost:3000/leona/food-fried-chicken-rice.jpg' },
  foodCaesarSalad: { uri: 'http://localhost:3000/leona/food-caesar-salad.jpg' },
} as const;

export type ImageKey = keyof typeof images;
