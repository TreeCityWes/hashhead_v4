export type Gpu = "nvidia" | "amd";
export type Reach = "local" | "lan";
export type Tuning = "default" | "streams" | "rtx3060";

export interface InstallOptions {
  gpu: Gpu;
  address: string;
  reach: Reach;
  upload: boolean;
  tuning: Tuning;
}

export const DEFAULT_INSTALL: InstallOptions = {
  gpu: "nvidia",
  address: "0xYourAddress",
  reach: "local",
  upload: false,
  tuning: "default",
};

const TUNING_FLAGS: Record<Tuning, string> = {
  default: "",
  streams: "--cudaStreams 2",
  rtx3060: "--cudaStreams 2 --batchSize 448 --warpsPerBlock 1",
};

export const BUILD_TOOLS = {
  label: "Build tools",
  code: `sudo apt install build-essential tar curl zip unzip git cmake ninja-build
git clone https://github.com/microsoft/vcpkg.git "$HOME/vcpkg"
"$HOME/vcpkg/bootstrap-vcpkg.sh" -disableMetrics`,
};

const lines = (parts: string[]) => parts.filter(Boolean).join(" \\\n  ");

/** Follows treeminer/doc/BUILD_INSTRUCTIONS.md in the tree_miner repo. */
export const installSteps = ({ gpu, address, reach, upload, tuning }: InstallOptions) => [
  {
    label: "Clone",
    code: "git clone https://github.com/TreeCityWes/tree_miner.git && \\\n  cd tree_miner",
  },
  {
    label: "Configure",
    code: lines([
      "cmake -S treeminer -B build -G Ninja",
      "-DCMAKE_BUILD_TYPE=Release",
      gpu === "amd" ? "-DTREEMINER_GPU_BACKEND=HIP" : "",
      '-DCMAKE_TOOLCHAIN_FILE="$HOME/vcpkg/scripts/buildsystems/vcpkg.cmake"',
      '-DVCPKG_OVERLAY_TRIPLETS="$PWD/treeminer/custom-triplets"',
      "-DVCPKG_TARGET_TRIPLET=x64-linux-static",
    ]),
  },
  {
    label: "Build",
    code: 'cmake --build build --parallel "$(nproc)" && \\\n  ctest --test-dir build',
  },
  {
    label: "Mine",
    code: `mkdir -p "$HOME/.treeminer"
${lines([
  "./build/bin/xenblocksMiner --execute",
  `--minerAddr ${address}`,
  "--totalDevFee 0",
  '--journalPath "$HOME/.treeminer/journal.db"',
  `--dashboard-bind ${reach === "local" ? "127.0.0.1" : "0.0.0.0"}`,
  upload ? "" : "--donotupload",
  gpu === "nvidia" ? TUNING_FLAGS[tuning] : "",
])}`,
  },
];
