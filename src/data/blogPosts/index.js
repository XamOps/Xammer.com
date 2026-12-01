/* Registry of problem-based blog posts rendered by ProblemBlogPage.
   Order = newest/most important first on the /blog listing. */
import whyIsMyAwsBillSoHigh from './why-is-my-aws-bill-so-high';
import howToReduceAwsCloudCosts from './how-to-reduce-aws-cloud-costs';
import howToReduceKubernetesCosts from './how-to-reduce-kubernetes-costs';
import howToIdentifyUnusedCloudResources from './how-to-identify-unused-cloud-resources';
import cloudInfrastructureAutomationChallenges from './cloud-infrastructure-automation-challenges';
import howToAutomateManualDevopsTasks from './how-to-automate-manual-devops-tasks';
import howToDetectCloudConfigurationDrift from './how-to-detect-cloud-configuration-drift';
import howToReduceMttrInDevops from './how-to-reduce-mttr-in-devops';
import awsVsAzureVsGcpCloudCostOptimization from './aws-vs-azure-vs-gcp-cloud-cost-optimization';
import cloudMonitoringChallenges from './cloud-monitoring-challenges';
import howToReduceCloudDowntime from './how-to-reduce-cloud-downtime';
import devopsAutomationChallenges from './devops-automation-challenges';
import kubernetesClusterCostOptimization from './kubernetes-cluster-cost-optimization';
import cloudSecurityMisconfigurationRisks from './cloud-security-misconfiguration-risks';

const blogPosts = [
  whyIsMyAwsBillSoHigh,
  howToReduceAwsCloudCosts,
  howToReduceKubernetesCosts,
  howToIdentifyUnusedCloudResources,
  cloudInfrastructureAutomationChallenges,
  howToAutomateManualDevopsTasks,
  howToDetectCloudConfigurationDrift,
  howToReduceMttrInDevops,
  awsVsAzureVsGcpCloudCostOptimization,
  cloudMonitoringChallenges,
  howToReduceCloudDowntime,
  devopsAutomationChallenges,
  kubernetesClusterCostOptimization,
  cloudSecurityMisconfigurationRisks,
];

export default blogPosts;
