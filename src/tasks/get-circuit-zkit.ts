import { CircuitZKit, ProvingSystemType } from "@solarity/zkit";
import { HardhatRuntimeEnvironment } from "hardhat/types/hre";
import { NewTaskActionFunction } from "hardhat/types/tasks";
import { GetCircuitZKitConfig } from "../types/tasks/index.js";

const getCircuitZKit: NewTaskActionFunction<GetCircuitZKitConfig> = async (
  taskArgs: GetCircuitZKitConfig,
  hre: HardhatRuntimeEnvironment,
): Promise<CircuitZKit<ProvingSystemType>> => {
  return hre.zkit.circuitZKitBuilder.getCircuitZKit(
    taskArgs.circuitName,
    taskArgs.provingSystem,
    taskArgs.verifiersDir,
  );
};

export default getCircuitZKit;
