import { CircuitZKit, ProvingSystemType } from "@solarity/zkit";
import { HardhatRuntimeEnvironmentHooks } from "hardhat/types/hooks";

import { CircuitArtifacts } from "../artifacts/CircuitArtifacts.js";
import { CircuitZKitBuilder } from "../core/index.js";
import { SUBTASK_ZKIT_GET_CIRCUIT_ZKIT } from "../task-names.js";

export default async (): Promise<Partial<HardhatRuntimeEnvironmentHooks>> => ({
  created: async (_, hre) => {
    const circuitArtifacts: CircuitArtifacts = new CircuitArtifacts(hre);
    const circuitZKitBuilder: CircuitZKitBuilder = new CircuitZKitBuilder(hre);

    hre.zkit = {
      circuitArtifacts,
      circuitZKitBuilder,
      getCircuit: async (
        circuitName: string,
        provingSystem?: ProvingSystemType,
      ): Promise<CircuitZKit<ProvingSystemType>> => {
        return hre.tasks.getTask(SUBTASK_ZKIT_GET_CIRCUIT_ZKIT).run({ circuitName, provingSystem });
      },
    };
  },
});
