#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import { AgentCoreStack } from "../lib/agentcore-stack";

const app = new cdk.App();
new AgentCoreStack(app, "AgentCoreStack", {});
