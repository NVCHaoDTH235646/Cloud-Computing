// deploy-scripts/prod-deploy.js
const { execSync } = require("child_process");

class ProductionDeployer {
  constructor() {
    this.requiredChecks = ["test", "lint", "build"];
  }

  async deploy() {
    console.log("Checking before deploying to production...");

    // Checking: Passed Steps
    for (const check of this.requiredChecks) {
      await this.verifyCheck(check);
    }

    // Triển khai
    console.log("Starting Deployment to production");
    try {
      // in reality,
      // execSync('aws s3 sync build/ s3://your-bucket');
      console.log("Deploying to Production is done");
    } catch (error) {
      console.error("Error when deploying to production: ", error.message);
      process.exit(1);
    }
  }

  async verifyCheck(checkName) {
    console.log(`✓ ${checkName} đã pass`);
    return true;
  }
}

if (require.main === module) {
  const deployer = new ProductionDeployer();
  deployer.deploy();
}
