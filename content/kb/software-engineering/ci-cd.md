+++
title = "Continuous Integration and Deployment"
description = "Automating software delivery"
+++
Teams integrate code via version control tools like [Git](@/kb/coding/git.md). Pipeline systems build and test code upon commit. Validation finds issues in the opening phases. Deployments ship improvements to production environments with minimal friction. This workflow reduces risk and accelerates delivery.

### Continuous Integration

Developers merge code into the main branch every day. Automation servers trigger on each commit. The system compiles the code. It executes the test suite. Validation blocks broken code from reaching the main branch. 

### Continuous Deployment

Releases reach users without human intervention. The system pushes artifacts to production servers. Automated health checks verify the deployment. Rollbacks restore previous versions upon failure.

### Infrastructure as Code

Engineers define environments using configuration files. Version control tracks changes to infrastructure. Tools provision resources without manual pointing and clicking. This ensures parity between staging and production.

### Tools and Links

- [Continuous Integration (Wikipedia)](https://en.wikipedia.org/wiki/Continuous_integration)
- [GitHub Actions](https://github.com/features/actions)
- [Jenkins](https://www.jenkins.io/)
- [Terraform](https://www.terraform.io/)
