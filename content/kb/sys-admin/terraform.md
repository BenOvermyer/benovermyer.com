+++
title = "Terraform"
description = "Infrastructure as code definitions"
+++

# Managing Infrastructure State

Terraform translates declarative code into cloud resources. It tracks these assets in a state file. Obsolete state files cause failure during standard operations. You maintain state hygiene to prevent provisioning errors.

# Upgrading Legacy Providers

Codebases from the distant past use deprecated provider referencing schemes. Terraform versions preceding 0.13 exhibit this behavior. Execution generates an "Invalid legacy provider address" exception. HashiCorp mandates explicit namespace declarations in modern iterations. You modify the backend state data to reflect the current registry architecture. Use the integrated state tool to execute this migration in a single command. 

```bash
terraform state replace-provider \
-auto-approve \
"registry.terraform.io/-/aws" \
"hashicorp/aws"
```

This procedure updates the internal index. It connects your resources to the standard provider distribution mechanism.
