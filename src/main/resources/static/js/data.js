var TOOLS = [
{
 id:'linux', name:'Linux', icon:'linux/linux-original.svg', tag:'The operating system under almost every server',
 what:'Linux is the open-source operating system that runs most cloud servers, containers and CI agents.',
 why:'EC2, Docker hosts and Kubernetes nodes are all Linux. Logs, permissions, processes and disk are managed from its shell, so every outage investigation starts here.',
 q:'Production server is unreachable over the app port and the disk alarm is firing. What do you do?',
 steps:['Log in via SSH or the console and run <code>df -h</code> to see which filesystem is full.','Find the big directories with <code>du -sh /var/* | sort -h</code>; logs in <code>/var/log</code> are the usual cause.','Compress or delete old logs, then run <code>journalctl --vacuum-size=200M</code>.','Restart the service with <code>systemctl restart app</code> and check <code>systemctl status app</code>.','Add logrotate and a disk alert so it does not happen again.'],
 flow:[['Alert','Disk usage alarm fires'],['df -h','Root filesystem is 100% full'],['du -sh','Old logs found in /var/log'],['Clean up','Logs compressed and removed'],['Restart','Service is healthy again']],
 quiz:{q:'Which command shows free disk space per filesystem?',opts:['df -h','ls -l','top','chmod'],a:0,why:'df -h reports used and free space for each mounted filesystem.'}
},
{
 id:'git', name:'Git', icon:'git/git-original.svg', tag:'Version control for every change',
 what:'Git records every change to your code so you can compare, branch, merge and go back to any earlier version.',
 why:'Production changes need history and accountability. Git lets you see who changed what, review it, and revert a bad release quickly.',
 q:'A release broke production ten minutes ago. How do you get back to a working state?',
 steps:['Find the bad commit with <code>git log --oneline</code>.','Undo it safely on the shared branch with <code>git revert &lt;commit&gt;</code>.','Push the revert so the pipeline redeploys the previous behaviour.','Confirm the service is healthy in monitoring.','Write a short post-incident note on what went wrong.'],
 flow:[['Bad commit','Release causes errors'],['git log','Culprit commit identified'],['git revert','New commit undoes the change'],['git push','Pipeline is triggered'],['Healthy','Production is back to normal']],
 quiz:{q:'Which command undoes a pushed commit without rewriting history?',opts:['git reset --hard','git revert','git stash','git rebase'],a:1,why:'git revert adds a new commit that reverses the old one, so shared history stays intact.'}
},
{
 id:'github', name:'GitHub', icon:'github/github-original.svg', tag:'Where the team collaborates on code',
 what:'GitHub hosts Git repositories and adds pull requests, code review, issues and automation on top.',
 why:'It is the gate between a developer and production: protected branches, required reviews and webhooks that start the CI/CD pipeline.',
 q:'An unreviewed change was pushed straight to main and deployed. How do you prevent it?',
 steps:['Open repository Settings and add a branch protection rule for <code>main</code>.','Require pull requests with at least one approval.','Require status checks (build, tests, SonarQube) to pass before merge.','Block force pushes and direct pushes, including for admins.','Add CODEOWNERS so the right people review sensitive files.'],
 flow:[['Branch','Developer works on a feature branch'],['Pull request','Change is proposed for review'],['Checks','Build and tests run automatically'],['Review','A teammate approves'],['Merge','Webhook triggers deployment']],
 quiz:{q:'What blocks merging until tests pass?',opts:['Issues','Branch protection with required status checks','Forks','Gists'],a:1,why:'Required status checks in a branch protection rule stop a merge until the checks pass.'}
},
{
 id:'aws', name:'AWS', icon:'amazonwebservices/amazonwebservices-plain-wordmark.svg', tag:'Cloud infrastructure on demand',
 what:'Amazon Web Services provides servers, networks, storage and managed services you rent by the hour.',
 why:'Production capacity, high availability and security controls come from services such as EC2, ALB, Auto Scaling, VPC and IAM.',
 q:'Traffic doubled and your single EC2 instance is overloaded. How do you keep the site up?',
 steps:['Check CloudWatch for CPU and request metrics to confirm the cause.','Put an Application Load Balancer in front of the instances.','Create a launch template and an Auto Scaling group across two Availability Zones.','Add a target-tracking policy, for example 60% average CPU.','Verify that health checks pass and new instances register with the ALB.'],
 flow:[['Traffic spike','CPU climbs above 80%'],['CloudWatch','Alarm triggers scaling'],['Auto Scaling','New EC2 instances launch'],['ALB','Targets pass health checks'],['Balanced','Load is spread across instances']],
 quiz:{q:'Which service spreads incoming traffic across EC2 instances?',opts:['S3','Route 53','Elastic Load Balancing','IAM'],a:2,why:'Elastic Load Balancing distributes requests across healthy targets.'}
},
{
 id:'jenkins', name:'Jenkins', icon:'jenkins/jenkins-original.svg', tag:'Automates build, test and deploy',
 what:'Jenkins is a CI/CD server that runs your pipeline, written as a Jenkinsfile, every time code changes.',
 why:'It removes manual, error-prone releases. Every commit is built, tested, scanned and shipped the same way.',
 q:'The pipeline fails at the Docker push stage with "unauthorized". How do you fix it?',
 steps:['Open the failed build console output and find the exact error line.','Check that the credential ID in the Jenkinsfile matches the one in Jenkins.','Re-enter the Docker Hub username and access token in the credential.','Confirm the image name uses the correct Docker Hub repository.','Rebuild and watch the Push stage finish.'],
 flow:[['Push','Webhook notifies Jenkins'],['Build','Maven compiles and packages'],['Scan','SonarQube checks quality'],['Image','Docker image is built and pushed'],['Deploy','Kubernetes rolls out the new version']],
 quiz:{q:'Which file defines a Jenkins pipeline as code?',opts:['pom.xml','Dockerfile','Jenkinsfile','main.tf'],a:2,why:'The Jenkinsfile holds the pipeline stages and lives in the repository.'}
},
{
 id:'docker', name:'Docker', icon:'docker/docker-original.svg', tag:'Package once, run anywhere',
 what:'Docker packages an app and its dependencies into an image that runs the same on any machine.',
 why:'It ends "works on my machine". The image tested in CI is the exact one that runs in production.',
 q:'A container keeps restarting in production. How do you find out why?',
 steps:['Run <code>docker ps -a</code> to see the status and restart count.','Read the output with <code>docker logs --tail 100 &lt;container&gt;</code>.','Check the exit code with <code>docker inspect</code>; 137 usually means out of memory.','Fix the cause: missing environment variable, wrong port or memory limit.','Rebuild the image, push it and redeploy.'],
 flow:[['Dockerfile','Instructions for the image'],['docker build','Image is created'],['docker push','Image goes to Docker Hub'],['docker run','Container starts on the server'],['Running','App answers on port 8080']],
 quiz:{q:'What does a Dockerfile describe?',opts:['How to build an image','Cluster nodes','Cloud networking','Alert rules'],a:0,why:'A Dockerfile lists the steps used to build a container image.'}
},
{
 id:'kubernetes', name:'Kubernetes', icon:'kubernetes/kubernetes-plain.svg', tag:'Runs containers at scale',
 what:'Kubernetes schedules containers across many machines and keeps the desired number running.',
 why:'It gives self-healing, rolling updates and easy scaling, so a crashed pod or a new release does not cause downtime.',
 q:'After a deployment, pods show CrashLoopBackOff. What do you do?',
 steps:['List pods with <code>kubectl get pods</code> and note the failing one.','Read the failure with <code>kubectl logs &lt;pod&gt; --previous</code>.','Run <code>kubectl describe pod &lt;pod&gt;</code> to see events like failed probes or OOMKilled.','Roll back at once with <code>kubectl rollout undo deployment/demoapp</code>.','Fix the config or image, then deploy again.'],
 flow:[['kubectl apply','New version submitted'],['Deployment','Creates a new ReplicaSet'],['Rolling update','New pods start one by one'],['Probes','Pods become Ready'],['Service','Traffic reaches the new pods']],
 quiz:{q:'Which command rolls a deployment back?',opts:['kubectl rollout undo','kubectl delete node','kubectl expose','kubectl cordon'],a:0,why:'kubectl rollout undo returns the deployment to its previous revision.'}
},
{
 id:'terraform', name:'Terraform', icon:'terraform/terraform-original.svg', tag:'Infrastructure as code',
 what:'Terraform describes cloud resources in .tf files and creates, changes or destroys them to match.',
 why:'Environments become repeatable and reviewable. No one has to click through a console, and drift is easy to spot.',
 q:'Someone changed a security group by hand and now Terraform wants to modify it. What do you do?',
 steps:['Run <code>terraform plan</code> and read exactly which attributes differ.','Decide whether the manual change was correct or an accident.','If it was wrong, run <code>terraform apply</code> to restore the code version.','If it was right, update the .tf file so code matches reality.','Restrict console write access and keep state in a locked remote backend.'],
 flow:[['Write .tf','Resources are declared'],['init','Providers are downloaded'],['plan','Changes are previewed'],['apply','Resources are created'],['State','Real world matches the code']],
 quiz:{q:'Which command previews changes before applying them?',opts:['terraform init','terraform plan','terraform fmt','terraform output'],a:1,why:'terraform plan shows what would be created, changed or destroyed.'}
},
{
 id:'ansible', name:'Ansible', icon:'ansible/ansible-original.svg', tag:'Configure many servers at once',
 what:'Ansible configures servers over SSH using simple YAML playbooks, with no agent to install.',
 why:'Patching, installing packages and changing config on dozens of servers becomes one repeatable command.',
 q:'A critical security patch must reach 40 servers today. How do you do it safely?',
 steps:['Put the servers in an inventory file, grouped by role.','Write a playbook with the package update and a service restart handler.','Test with <code>--check</code> and on one staging host first.','Run with <code>serial: 5</code> so only five servers change at a time.','Verify versions and health checks, then report completion.'],
 flow:[['Inventory','Target servers listed'],['Playbook','Tasks written in YAML'],['SSH','Ansible connects to hosts'],['Tasks run','Packages updated in batches'],['Idempotent','Re-running changes nothing new']],
 quiz:{q:'What format are Ansible playbooks written in?',opts:['JSON only','XML','YAML','HCL'],a:2,why:'Playbooks are YAML files describing tasks.'}
},
{
 id:'python', name:'Python', icon:'python/python-original.svg', tag:'The automation glue',
 what:'Python is a readable scripting language used for automation, tooling and cloud SDK work such as boto3.',
 why:'Repeated chores like cleaning old snapshots, tagging resources or parsing logs become small scripts that run on a schedule.',
 q:'The AWS bill jumped because of forgotten unattached volumes. How would Python help?',
 steps:['Use boto3 to list EBS volumes in each region.','Filter for volumes with state <code>available</code> (not attached).','Print or report the list with size and age for review.','Snapshot then delete the confirmed unused volumes.','Run the script weekly with Lambda or cron and send a summary.'],
 flow:[['boto3','Connect to AWS API'],['List','Fetch all EBS volumes'],['Filter','Keep unattached volumes'],['Clean','Snapshot and delete'],['Report','Savings are sent to the team']],
 quiz:{q:'Which library is the AWS SDK for Python?',opts:['requests','boto3','flask','numpy'],a:1,why:'boto3 is the official AWS SDK for Python.'}
},
{
 id:'maven', name:'Maven', icon:'maven/maven-original.svg', tag:'Builds and manages Java dependencies',
 what:'Maven builds Java projects using a pom.xml that lists dependencies, plugins and build steps.',
 why:'It gives a consistent build everywhere: the same command compiles, tests and packages the jar on a laptop and on Jenkins.',
 q:'The Jenkins build fails with "Could not resolve dependencies". What is your approach?',
 steps:['Read the console log for the exact artifact that failed to download.','Check the version and spelling in <code>pom.xml</code>.','Confirm the Jenkins agent can reach Maven Central or your Nexus repository.','Run <code>mvn clean package -U</code> to force a fresh download.','Fix proxy or credentials settings in <code>settings.xml</code> if needed.'],
 flow:[['pom.xml','Dependencies declared'],['compile','Source code compiled'],['test','Unit tests run'],['package','demoapp.jar created'],['Artifact','Ready for Docker build']],
 quiz:{q:'Which file defines a Maven project?',opts:['build.gradle','pom.xml','package.json','Makefile'],a:1,why:'pom.xml is the Project Object Model for Maven.'}
},
{
 id:'sonarqube', name:'SonarQube', icon:'sonarqube/sonarqube-original.svg', tag:'Code quality gate',
 what:'SonarQube scans source code for bugs, vulnerabilities and code smells and reports a quality score.',
 why:'It catches problems before release. A failing quality gate stops risky code from reaching production.',
 q:'The quality gate fails and blocks the release the night before launch. What do you do?',
 steps:['Open the SonarQube project and see which condition failed.','Check new bugs, vulnerabilities and security hotspots first.','Fix real issues; do not simply lower the gate.','Mark confirmed false positives with a comment.','Re-run the pipeline and confirm the gate passes.'],
 flow:[['Commit','New code arrives'],['Scanner','mvn sonar:sonar runs'],['Analysis','Bugs and smells detected'],['Quality gate','Pass or fail decision'],['Pipeline','Continues only if it passes']],
 quiz:{q:'What decides if code may move forward in SonarQube?',opts:['Dashboard color','Quality gate','Branch name','Plugin count'],a:1,why:'The quality gate is a set of conditions the code must meet.'}
},
{
 id:'nexus', name:'Nexus', icon:null, tag:'Private artifact repository',
 what:'Nexus Repository stores build artifacts such as jars and Docker images and proxies public repositories.',
 why:'Builds stay fast and repeatable. If Maven Central is down, the team still builds from the cached copy in Nexus.',
 q:'Builds suddenly fail because a public repository is down. How does Nexus help?',
 steps:['Point Maven to the Nexus group repository in <code>settings.xml</code>.','Nexus serves dependencies it has already cached from Maven Central.','Builds continue even when the public site is unreachable.','Publish internal jars to a hosted repository for other teams.','Set cleanup policies so storage does not fill up.'],
 flow:[['Build asks','Maven requests a library'],['Nexus','Checks its own cache'],['Cache hit','Returns the cached jar'],['Cache miss','Fetches once from public repo'],['Stored','Next build is faster']],
 quiz:{q:'What does Nexus mainly store?',opts:['Build artifacts','Server metrics','Terraform state only','Chat logs'],a:0,why:'Nexus is an artifact repository for jars, images and packages.'}
},
{
 id:'prometheus', name:'Prometheus', icon:'prometheus/prometheus-original.svg', tag:'Collects metrics and fires alerts',
 what:'Prometheus scrapes numeric metrics from your services, stores them as time series and evaluates alert rules.',
 why:'You learn about a problem from an alert, not from a customer. Error rate, latency and saturation are all measured.',
 q:'Users report slowness but nobody got an alert. What was missing and how do you fix it?',
 steps:['Check that Prometheus is scraping the app target and it shows <code>UP</code>.','Query request latency and error rate in PromQL.','Write an alert rule, for example error rate above 5% for 5 minutes.','Route the alert through Alertmanager to Slack or email.','Test the alert and add a runbook link to it.'],
 flow:[['Exporter','App exposes /metrics'],['Scrape','Prometheus pulls data'],['Rules','Thresholds evaluated'],['Alertmanager','Notification is routed'],['On-call','Engineer is paged']],
 quiz:{q:'How does Prometheus normally collect metrics?',opts:['Apps push by email','It scrapes HTTP endpoints','It reads Git commits','Through SSH logins'],a:1,why:'Prometheus pulls metrics from /metrics endpoints on a schedule.'}
},
{
 id:'grafana', name:'Grafana', icon:'grafana/grafana-original.svg', tag:'Dashboards for your metrics',
 what:'Grafana turns data from Prometheus and other sources into dashboards and visual alerts.',
 why:'During an incident you need one screen showing traffic, errors, latency and resources, so the cause is found in minutes.',
 q:'An outage is in progress. How do you use Grafana to find the cause fast?',
 steps:['Open the service dashboard and set the time range to the last hour.','Look for the moment the error rate or latency changed.','Compare CPU, memory and request count at that same moment.','Check annotations for a deployment at that time.','Roll back or scale based on what you see, then watch the graphs recover.'],
 flow:[['Data source','Prometheus connected'],['Query','PromQL panels built'],['Dashboard','Key graphs on one screen'],['Spike seen','Errors rise after deploy'],['Action','Rollback, graphs recover']],
 quiz:{q:'What is Grafana mostly used for?',opts:['Building images','Visualizing metrics','Storing code','Managing DNS'],a:1,why:'Grafana visualizes data from sources like Prometheus.'}
}
];
