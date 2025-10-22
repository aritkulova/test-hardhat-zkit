export type CompileTaskConfig = {
  json?: boolean;
  c?: boolean;
  force?: boolean;
  quiet?: boolean;
  optimization?: string; //todo
};

type optimisationType = "O0" | "O1" | "O2" | undefined;
