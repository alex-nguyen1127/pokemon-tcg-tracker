#!/usr/bin/env node
import "source-map-support/register";
import * as cdk from "aws-cdk-lib";
import { PokemonTrackerStack } from "../lib/pokemon-tracker-stack";

const app = new cdk.App();
new PokemonTrackerStack(app, "PokemonTrackerStack", {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION || "us-east-1",
  },
  description: "Pokemon TCG portfolio tracker: API, storage, scheduled price refresh, PWA hosting",
});