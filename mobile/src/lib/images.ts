// Every image the template uses, cropped from the Leona design. Swap these for your own assets.

/** A bundled `require()` asset or a remote image. */
export type ImageAsset = number | { uri: string };

export const images = {
  welcomeHero: require('../../assets/images/welcome-hero.jpg'),
  logo: require('../../assets/images/logo-lioness.png'),
  avatar: require('../../assets/images/avatar-frieda.png'),
  stepsMap: require('../../assets/images/steps-map.jpg'),
  programHeader: require('../../assets/images/program-header.jpg'),
  programBackBiceps: require('../../assets/images/program-back-biceps.jpg'),

  catWarmUp: require('../../assets/images/cat-warm-up.jpg'),
  catCardio: require('../../assets/images/cat-cardio.jpg'),
  catWeightlifting: require('../../assets/images/cat-weightlifting.jpg'),
  catCrossfit: require('../../assets/images/cat-crossfit.jpg'),
  catStamina: require('../../assets/images/cat-stamina.jpg'),
  catMeditation: require('../../assets/images/cat-meditation.jpg'),

  goalGrowMuscles: require('../../assets/images/goal-grow-muscles.jpg'),
  goalBuildStamina: require('../../assets/images/goal-build-stamina.jpg'),
  goalLoseWeight: require('../../assets/images/goal-lose-weight.jpg'),
  goalInnerPeace: require('../../assets/images/goal-inner-peace.jpg'),

  exPullUps: require('../../assets/images/ex-pull-ups.jpg'),
  exReverseFlyers: require('../../assets/images/ex-reverse-flyers.jpg'),
  exRearDeltPull: require('../../assets/images/ex-rear-delt-pull.jpg'),
  exBentOverRows: require('../../assets/images/ex-bent-over-rows.jpg'),
  exBarbellDeadlift: require('../../assets/images/ex-barbell-deadlift.jpg'),
  exBarbellCurls: require('../../assets/images/ex-barbell-curls.jpg'),
  exLegRaises: require('../../assets/images/ex-leg-raises.jpg'),

  foodPancakes: require('../../assets/images/food-pancakes.jpg'),
  foodPancakesHero: require('../../assets/images/food-pancakes-hero.jpg'),
  foodMashedEggs: require('../../assets/images/food-mashed-eggs.jpg'),
  foodFriedChickenRice: require('../../assets/images/food-fried-chicken-rice.jpg'),
  foodCaesarSalad: require('../../assets/images/food-caesar-salad.jpg'),
} as const;

export type ImageKey = keyof typeof images;
