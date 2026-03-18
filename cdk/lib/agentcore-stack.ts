import {
	AgentRuntimeArtifact,
	Runtime,
} from "@aws-cdk/aws-bedrock-agentcore-alpha";
import * as cdk from "aws-cdk-lib";
import { PolicyStatement } from "aws-cdk-lib/aws-iam";
import type { Construct } from "constructs";

export class AgentCoreStack extends cdk.Stack {
	constructor(scope: Construct, id: string, props?: cdk.StackProps) {
		super(scope, id, props);

		const runtime = new Runtime(this, "StrandsAgentsTS", {
			runtimeName: "StrandsAgentsTS",
			agentRuntimeArtifact: AgentRuntimeArtifact.fromAsset("../"), // Dockerfileの場所
		});

		runtime.addToRolePolicy(
			new PolicyStatement({
				actions: [
					"bedrock:InvokeModel",
					"bedrock:InvokeModelWithResponseStream",
				],
				resources: [
					"arn:aws:bedrock:*::foundation-model/*",
					`arn:aws:bedrock:${this.region}:${this.account}:inference-profile/*`,
				],
			}),
		);
	}
}
