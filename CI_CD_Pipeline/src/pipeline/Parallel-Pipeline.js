// parallel-pipeline.js
class ParallelPipeline {
  constructor() {
    this.tasks = {
      lint: { name: "Check code style", duration: 2000 },
      unitTests: { name: "Run Unit Test", duration: 3000 },
      integrationTests: { name: "Run Integration Test", duration: 4000 },
    };
  }

  async runParallelTasks() {
    console.log("Starting...");

    const promises = Object.entries(this.tasks).map(async ([key, task]) => {
      console.log(`Start: ${task.name}`);

      await new Promise((resolve) => setTimeout(resolve, task.duration));
      console.log(`Finish: ${task.name}`);
      return { task: key, status: "success" };
    });

    const results = await Promise.all(promises);
    console.log("All Parallel Processes are done");
    return results;
  }
}

// Run
const pipeline = new ParallelPipeline();
pipeline.runParallelTasks();
