# Examples

Rhylthyme includes built-in example programs that demonstrate different features and environment types. You can open any example directly from the web app sidebar under **Examples**, or use the links below.

## Built-in Examples

### Breakfast Schedule

A kitchen program coordinating scrambled eggs, bacon, and toast in parallel.

**[Open in web app](https://www.rhylthyme.com/api/example/breakfast_schedule)**

--8<-- "includes/example-timelines/breakfast_schedule.html"

- **Environment**: Kitchen
- **Concepts demonstrated**: Parallel tracks, variable durations, delayed starts (`programStartOffset`), resource constraints
- 3 tracks, resource constraints on stove burners and prep stations

### Academy Awards Ceremony

An event program modeling the flow of an awards ceremony.

**[Open in web app](https://www.rhylthyme.com/api/example/academy_awards)**

--8<-- "includes/example-timelines/academy_awards_ceremony.html"

- **Environment**: Event
- **Concepts demonstrated**: Sequential ceremony segments, manual triggers, indefinite durations

### Lab Experiment

A laboratory protocol with preparation, analysis, and cleanup phases.

**[Open in web app](https://www.rhylthyme.com/api/example/lab_experiment)**

--8<-- "includes/example-timelines/lab_experiment.html"

- **Environment**: Laboratory
- **Concepts demonstrated**: Variable durations for analysis steps, sequential dependencies

### Airport Runway Schedule

A morning of landings and takeoffs for three flights at an airport with two runways.

**[Open in web app](https://www.rhylthyme.com/api/example/airport_turnaround)**

--8<-- "includes/example-timelines/airport_program_example.html"

- **Environment**: Airport
- **Concepts demonstrated**: One track per flight, runways and the taxiway as shared resources, delayed starts, buffered triggers

### Bakery Production Run

A bakery program managing multiple dough batches through mixing, proofing, and baking.

**[Open in web app](https://www.rhylthyme.com/api/example/bakery_production)**

--8<-- "includes/example-timelines/bakery_program_example.html"

- **Environment**: Bakery
- **Concepts demonstrated**: Resource constraints on ovens and mixers, buffers between steps

### Three Trays, One Oven

Three trays of cookies through one oven onto a rack that holds two. Each tray
starts cooling as it comes out (`instances: "each"`), boxing waits for all
three (`instances: "all"`), and `maxInFlight: 2` holds the third bake until a
rack slot is free.

--8<-- "includes/example-timelines/cookies_three_trays.html"

- **File**: `rhylthyme-examples/programs/cookies_three_trays.json`
- **Environment**: Kitchen
- **Concepts demonstrated**: Per-instance chains, an explicit barrier, an
  in-flight limit distinct from `maxConcurrent`

### Twelve Samples, One Rotor

Twelve samples aliquoted into a centrifuge rotor that holds six, spun and
unloaded per sample, then pooled into two parallel thermocycler runs.

--8<-- "includes/example-timelines/pcr_twelve_samples.html"

- **File**: `rhylthyme-examples/programs/pcr_twelve_samples.json`
- **Environment**: Laboratory
- **Concepts demonstrated**: `maxInFlight: 6` on the rotor chain alongside
  `thermocycler maxConcurrent: 2`; a barrier feeding a replicated step

### Four Arrivals, Two Taxiway Slots

Four aircraft land five minutes apart, taxi in and dock per aircraft; the
apron holds two, so the third landing waits for the first aircraft to clear
the gate. Baggage handling waits for every arrival.

--8<-- "includes/example-timelines/airport_landings_taxi_gate.html"

- **File**: `rhylthyme-examples/programs/airport_landings_taxi_gate.json`
- **Environment**: Logistics
- **Concepts demonstrated**: `maxInFlight` over a staggered replicate, where
  the stagger delay is a minimum gap the gate may push out

![Example programs loaded in the web app](../assets/screenshots/examples-list.png)
<!-- TODO: Capture screenshot of the Examples section in the sidebar -->

## JSON Structure

Every example follows the same structure. Here's a minimal program with two sequential steps:

```json
{
  "programId": "hello-world",
  "name": "Hello World",
  "tracks": [
    {
      "trackId": "main",
      "name": "Main Track",
      "steps": [
        {
          "stepId": "greet",
          "name": "Greet",
          "task": "greeting",
          "duration": {"type": "fixed", "seconds": 5},
          "startTrigger": {"type": "programStart"}
        },
        {
          "stepId": "farewell",
          "name": "Farewell",
          "task": "farewell",
          "duration": {"type": "fixed", "seconds": 3},
          "startTrigger": {"type": "afterStep", "stepId": "greet"}
        }
      ]
    }
  ]
}
```

And here's a multi-track program with resource constraints:

```json
{
  "programId": "pasta-dinner",
  "name": "Pasta Dinner",
  "tracks": [
    {
      "trackId": "pasta",
      "name": "Pasta",
      "steps": [
        {
          "stepId": "boil-water",
          "name": "Boil Water",
          "task": "cooking",
          "duration": {"type": "fixed", "seconds": 300},
          "startTrigger": {"type": "programStart"}
        },
        {
          "stepId": "cook-pasta",
          "name": "Cook Pasta",
          "task": "cooking",
          "duration": {"type": "fixed", "seconds": 600},
          "startTrigger": {"type": "afterStep", "stepId": "boil-water"}
        }
      ]
    },
    {
      "trackId": "sauce",
      "name": "Sauce",
      "steps": [
        {
          "stepId": "prep-vegetables",
          "name": "Chop Vegetables",
          "task": "preparation",
          "duration": {"type": "fixed", "seconds": 600},
          "startTrigger": {"type": "programStart"}
        },
        {
          "stepId": "cook-sauce",
          "name": "Cook Sauce",
          "task": "cooking",
          "duration": {"type": "fixed", "seconds": 900},
          "startTrigger": {"type": "afterStep", "stepId": "prep-vegetables"}
        }
      ]
    }
  ],
  "resourceConstraints": [
    {"task": "cooking", "maxConcurrent": 4, "description": "Stove burners"},
    {"task": "preparation", "maxConcurrent": 2, "description": "Prep stations"}
  ]
}
```

## Manual Triggers

Steps can require user interaction. A step with a `manual` start trigger waits for you to click **Start Step** before it begins:

```json
{
  "stepId": "manual-step",
  "name": "Quality Check",
  "task": "inspection",
  "duration": {"type": "fixed", "seconds": 30},
  "startTrigger": {"type": "manual"}
}
```

See the [Manual Controls guide](../web-app/manual-controls.md) for details on how manual triggers, variable durations, and indefinite durations work during execution.

## Buffered Triggers

Use `afterStepWithBuffer` to add a delay between steps:

```json
{
  "stepId": "rest-dough",
  "name": "Rest Dough",
  "task": "resting",
  "duration": {"type": "fixed", "seconds": 3600},
  "startTrigger": {
    "type": "afterStepWithBuffer",
    "stepId": "knead",
    "bufferSeconds": 60
  }
}
```

## More Examples

- Browse the [rhylthyme-examples](https://github.com/rhylthyme/rhylthyme-examples) repository for additional programs across all environment types
- Use the **AI Chat** in the web app to generate custom programs from natural language descriptions
- Import recipes from Spoonacular or TheMealDB using the **Prompts** in the sidebar
