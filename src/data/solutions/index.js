/* Registry of solution pages rendered by SolutionPage. */
import cloudCostOptimizationPlatform from './cloud-cost-optimization-platform';
import kubernetesCostOptimization from './kubernetes-cost-optimization';
import cloudMonitoringAndReliability from './cloud-monitoring-and-reliability';
import cloudSecurityAutomation from './cloud-security-automation';

const solutionPages = [
  cloudCostOptimizationPlatform,
  kubernetesCostOptimization,
  cloudMonitoringAndReliability,
  cloudSecurityAutomation,
];

export default solutionPages;
