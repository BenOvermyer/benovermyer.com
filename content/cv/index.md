+++
title = "Curriculum Vitae"
description = "Ben Overmyer's detailed professional history, education, and work"
+++

**Ben Overmyer** · Full-stack and platform engineer · St. John's, Newfoundland

[Email me](mailto:ben@overmyer.net) · [LinkedIn](https://www.linkedin.com/in/benovermyer/) · [Concise résumé](@/resume/index.md)

This page collects my professional roles, business and creative work, and education in one place.

**Specialties:** Infrastructure (esp. with Terraform), back-end development (esp. Go), front-end development (esp. Svelte+TypeScript), performance, observability

**Preferred Programming Languages:** TypeScript, Python, Go, PHP

**Other Skills:** Team leadership, mentoring, architectural design, and communicating technical information to different audiences

## Work History

### Full-Stack Engineering Intern at RespAI

_June 2026 to present_

I work on a sensor- and AI-based system intended to reduce firefighters' cancer risk. My work spans planning, design, full-stack development, and verification. I review AI-generated code for correctness, performance, and alignment with project requirements. I also develop guidelines and guardrails to keep AI agents on task and reduce rework. The stack includes TypeScript and React for web applications, Swift for iOS apps, Python for APIs, GitHub Actions for CI, and AWS for infrastructure.

I set up a local OpenTofu workflow for the project's AWS infrastructure, updated the AWS provider locally to support `aws login`, and identified and reported a missing IAM permission in the developer access role.

### Backend Engineer Intern at Nutraforge

_September 2025 to December 2025_

While studying at Memorial University, I took an internship working as a backend and devops engineer at Nutraforge. The work was mostly automation and monitoring setup, with some backend development on two of the APIs behind the company's mobile app. The stack was Typescript, Node.js, and AWS.

### Senior Platform Engineer at Apiture

_July 2021 to July 2025_

I was one of two platform engineering leads, providing technical direction and mentoring to five platform engineers. I built deployment tooling that handled the details of AWS and Docker for application teams. Internally developed services ran in containers on Amazon ECS and Kubernetes.

- **WordPress hosting.** Architected and built a customer-site hosting platform on Amazon ECS, EFS, and RDS. Automated site launches and administration with Terraform, Python, Jenkins, and WP-CLI. Migrated the production database to private subnets and launched six customer sites in a single week.
- **Continuous delivery.** Maintained the shared Jenkins pipelines for a monorepo used by multiple development teams. Built and maintained containerized Jenkins build agents, added automated pull request creation to the shared Jenkins library, and updated operations pipelines to use prebuilt CLI releases. Worked with the Chief API Officer to integrate automated OpenAPI compliance checks and testing into CI/CD and to evaluate and deploy API gateways.
- **Observability.** Moved Grafana deployments into Terraform, including replacing a shared instance with the new deployment. Rebuilt the production Vector log collection servers and added Prometheus monitoring for tagged EC2 instances, Jenkins, and F5 BIG-IP load balancers. Rewrote the Pingdom data ingester with unit tests and outlier filtering, and shipped a 12-month uptime history for the status dashboard.
- **AWS automation and resilience.** Migrated an automated billing workflow to shared infrastructure, converted DynamoDB tables for an internal administration service to global tables across environments, and upgraded login and secrets commands in the internal Go CLI to AWS SDK for Go v2.
- **Production operations and security.** Participated in the on-call rotation, disaster recovery exercises, and monthly overnight AMI patching. Helped mitigate at least two major attacks using F5 load balancers, implemented OWASP Top 10 protections for hosted sites, and automated ingestion of Qualys scan results.
- **Engineering practices.** Introduced requirements documents and kickoff meetings for platform projects, wrote RFCs for internal tools and infrastructure changes, and helped interview and onboard platform engineers.

### DevOps Consultant at Solution Design Group

_May 2018 to July 2021_

I worked as a senior DevOps consultant for enterprise clients, helping them modernize cloud infrastructure, automate deployments, and move legacy VMs to containers. I managed Docker Swarm environments, began testing Kubernetes clusters with one client near the end of my tenure, and coached client teams on operational practices.

- **Azure infrastructure and container operations.** Wrote and maintained Chef cookbooks and recipes for individual Linux servers, including Docker hosts. Managed internal servers and Nginx reverse proxies that routed traffic to Docker hosts, and experimented with Traefik. Troubleshot recurring Docker Swarm overlay network failures, restoring connectivity by moving affected containers to replacement networks.
- **Containerization.** Wrote Dockerfiles and Docker Compose configurations to move legacy VM workloads into Docker Swarm.
- **Deployment automation.** Built a Go command line tool that used the Portainer API to deploy and update Docker Swarm services. The tool was used in multiple Azure DevOps pipelines.
- **AWS and GitLab.** Helped stand up and maintain an internal GitLab instance and its runners, which ran on EC2 and ECS. Worked on GitLab CI/CD pipelines for builds, tests, image publishing, and operational tasks.

I received SDG's top company award in both 2019 and 2020. One client hired additional SDG consultants because it was pleased with my performance. I also ran the internal DevOps and tabletop games communities and occasionally volunteered for other community leadership roles.

### DevOps Engineer at Spok, Inc

_November 2017 to May 2018_

I helped build and automate systems to keep Spok at the forefront of secure healthcare communications technology. My focus was on monitoring and alerting systems, but I also worked extensively with AWS and Jenkins CI/CD. I assisted an executive in prototyping and deploying a Matrix-based secure chat solution for use internally. I discovered and helped mitigate the effects from an AWS breach.

### Digital Manager, Operations at the Minneapolis Star Tribune

_September 2015 to November 2017_

I managed the Star Tribune's digital operations team and spent roughly half my time doing hands-on engineering alongside my direct reports. I oversaw the implementation and maintenance of the digital infrastructure and led initiatives to improve performance, reliability, and cost efficiency.

- **Infrastructure and deployments.** Led the adoption of AWS CloudFormation and started the transition from direct EC2 deployments to Docker containers on Amazon ECS. The APIs that delivered content from the proprietary CMS to the public website eventually moved to ECS.
- **Content delivery and database operations.** Managed Cloudflare for the public website and was responsible for MongoDB index tuning and backup and restore procedures.

### Senior Software Engineer at the Minneapolis Star Tribune

_September 2013 to September 2015_

I led infrastructure design for the Star Tribune's 2015 website rebuild and provisioned the AWS environment with Ansible. I used Classic Load Balancers to distribute traffic and configured EC2 Auto Scaling groups with CloudWatch alarms and resource-based scaling policies to add capacity. The platform later handled six times its normal daily traffic following Prince's death.

I also built the obituary API from scratch in PHP, using Laravel as the framework. It was one of the APIs that delivered content from the proprietary CMS to the public website.

### Senior Web Developer at Sportsdigita

_May 2013 to September 2013_

For the most part, I worked on back end systems using PHP and MySQL, with a heavy dose of Symfony2 and Doctrine. I was also the core developer of a versatile survey platform, the front end of which I built in AngularJS.

### Director of IT at Group 3 Marketing

_August 2011 to May 2013_

In addition to my duties as a lead developer, I managed the IT and development staff at G3M. In this capacity, I reduced IT infrastructure costs by 60% by migrating to the cloud, increased developer efficiency through the introduction of new processes like digital time tracking, and built client-tailored marketing databases and applications. I migrated legacy applications built on Visual Foxpro to PHP and lead development of a web-based loyalty rewards system built on Symfony2.

### Software Engineer at CHR Solutions

_June 2011 to June 2011_

I worked on telecommunications back end software using C# and C++. The role ended when headquarters reversed the local office's decision to hire our group of developers because the hiring had proceeded without corporate approval.

### Web Developer at Stinger Ghaffarian Technologies (USGS Eros Data Center)

_April 2008 to May 2011_

I aided in the development and design of several geospatial data delivery web applications using Java and PHP. I reimagined, redesigned and took ownership of the LPDAAC internal message board and other internal web-based communications projects.

### Web Developer at SAIC, Inc. (USGS Eros Data Center)

_August 2007 to April 2008_

I developed web applications for internal use. Primarily, I used Oracle Application Express, PHP, Oracle 10g, MySQL, and Java.

### Freelancer at Mana Trance Creative Services

_June 2002 to August 2007_

Over these six years I did freelance web design work on a sporadic basis.

### Computer Technician, Marketing Director, and Web Designer at Computer One

_August 2006 to May 2007_

Repaired and built computers, provided extensive customer support, designed and maintained company website, designed and implemented public relations and marketing campaigns, designed and produced all internal artwork, logos, and stationary.

### Level Designer at Binary Star

_January 2004 to June 2004_

I designed user interfaces and level layouts using proprietary software, Adobe Photoshop, 3D Studio MAX, and other tools. I also acted as liaison between the coding and artwork teams.

### Web Developer at Opportunity Technologies

_August 2002 to November 2002_

I designed and maintained two company websites, built a Flash-based virtual company lobby using 3D Studio MAX, and redesigned company branding.

## Business and Creative Work

### Co-founder at Silver Gryphon Games

I co-founded and helped run Silver Gryphon Games, a tabletop game company. My work included game design, writing, art, web tools, and business operations. The company has since closed. See my [writing credits](@/work/writing-credits.md), [art credits](@/work/art-credits.md), and [tabletop games](@/work/rpg/index.md) for individual projects.

### Independent Software

I build open-source software, including [Iron Arachne](https://github.com/ironarachne/ironarachne), a collection of worldbuilding generators. My [software projects](@/work/software.md) page has more detail.

## Education

### Memorial University of Newfoundland

M.A.Sc., Software Engineering, 2025 - present (in progress)

My studies cover formal theory, including algorithms and computational complexity, alongside applied software engineering practices such as formal verification, UML specification, and software development methodologies. I have also written several papers as part of the program.

### South Dakota State University

B.A., History, 2004 - 2007 (Degree Received)

I began as a computer science major, pursued a computer science and history double major, and ultimately completed a history degree. My capstone paper examined the American occupation of Japan after World War II. I also studied German.

**Activities and Societies:**

- [Phi Alpha Theta](https://www.phialphatheta.org/)
- [Japanese Animation & Culture Society](https://sdstate.campuslabs.com/engage/organization/jacs)
- Medieval Society
- Students in Free Enterprise

### Massey University

B.A., Japanese, 2002 - 2003 (Incomplete)

My studies focused primarily on Japanese language and culture.

### Otago Polytechnic School of Art and Design

B.F.A., Digital Media, 2000 - 2002 (Incomplete)

I studied fine arts across art history, art theory, sculpture, painting, ceramics, metalwork, and computer animation.

**Activities and Societies:**

- Anime & Gaming Organization: Dunedin
- New Carthage

### Drexel University

B.S., Digital Media, 1999 - 2000 (Incomplete)

My coursework combined Japanese language, fine arts, and computer audio.

**Activities and Societies:**

- Anime & Gaming Organization
