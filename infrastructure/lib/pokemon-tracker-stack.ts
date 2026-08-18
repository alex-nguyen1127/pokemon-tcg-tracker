import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";

export class PokemonTrackerStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
    // Resources get added here piece by piece.
  }
}