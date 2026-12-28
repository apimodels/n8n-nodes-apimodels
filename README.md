# @apimodels/n8n-nodes-apimodels

[![APIMODELS 30d Reliability](https://apimodels.app/api/v1/badge/overall.svg)](https://apimodels.app/reliability) [![Kling 4.5 Rate & Status](https://apimodels.app/api/v1/badge/kling-4.5.svg)](https://apimodels.app/models/kling-4.5) [![Seedance 2.0 Mini](https://apimodels.app/api/v1/badge/seedance-2.0-mini.svg)](https://apimodels.app/access/seedance-2-0-mini-fast-api) [![Nano Banana 3](https://apimodels.app/api/v1/badge/nano-banana-3.svg)](https://apimodels.app/models/nano-banana-3) [![GPT-6 Luna](https://apimodels.app/api/v1/badge/gpt-6-luna.svg)](https://apimodels.app/models/gpt-6-luna)

This is the official n8n community node for [APIMODELS](https://apimodels.app). It lets you generate AI videos, 8K RGBA images, natural speech audio, and multimodal chat completions across 195+ frontier AI models in your n8n workflows and AI Agents using a single API key and unified USD balance.

[APIMODELS](https://apimodels.app) provides commercial REST endpoints for **Kling 4.5**, **PixVerse V7**, **HappyWan (Wan 4.0)**, **Seedance 2.5 / 2.6**, **Wan 3.0 Spicy**, **Nano Banana 3**, **Seedream 5.5**, **SparkVoice 1.0**, and **Seed Audio 1.5** with multi-upstream failover and `$0.00` billing on failed tasks.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

- [Installation](#installation)
- [Operations](#operations)
- [Credentials](#credentials)
- [Compatibility](#compatibility)
- [Usage](#usage)
- [Resources](#resources)
- [Version history](#version-history)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation:

1. In your n8n instance, open **Settings > Community Nodes**.
2. Click **Install** and enter `@apimodels/n8n-nodes-apimodels`.
3. Acknowledge the community node prompt and click **Install**.

## Operations

This package includes the **APIMODELS** action node (`usableAsTool: true` for n8n AI Agents) with five resources:

- **Video**
  - **Create Generation**: Submit an asynchronous video generation job (`kling-4.5` 3–45s native audio, `pixverse-v7` 3–60s up to 2K with `@image1` multi-subject continuity, `happywan`, `happywan-prime`, `seedance-2.5`, `seedance-2.5-flash`, `wan-3.0-spicy`, `wan-2.2-i2v-spicy`, `minimax-h3-lite`, `veo-3.1-lite`). Supports text-to-video, first/last frame image-to-video, multi-reference URLs, and webhook callbacks.
  - **Get Task Status**: Poll `GET /v1/video/generations?task_id=...` for task completion (`PENDING`, `PROCESSING`, `SUCCESS`, `FAILED`), final MP4 URL, and credit cost.
  - **Upgrade Kling 4.5 Draft**: Promote any 14-day `kling-4.5` 480p draft `taskId` (`draft_task_id`) into a frame-locked `1080p` master MP4 without changing seed or camera motion.
- **Image**
  - **Generate**: Render or edit 1K–8K images via `nano-banana-3` (native 4-channel RGBA transparent PNGs), `seedream-5.5`, `seedream-5.0-pro-spicy`, `kling-image-4.0`, `gpt-image-2.6-flare`, and `z-image-spicy`, with optional reference image and binary `mask_url` inpainting.
- **Audio**
  - **Generate Speech**: Convert text scripts into natural spoken audio using `sparkvoice-1.0`, `seed-audio-1.5`, or `minimax-speech-02-hd`.
- **Chat**
  - **Create Completion**: Call OpenAI-compatible language and storyboard models on `/v1/chat/completions`.
- **Account**
  - **Get Balance**: Inspect available USD balance, credits held by running jobs, and per-key spending limits.
  - **Get Many Models**: List available models and live catalog metadata.

## Credentials

1. Sign up at [apimodels.app](https://apimodels.app) (new accounts include free trial credit to run an initial test generation).
2. Open **Dashboard > API Keys** and create a secret Bearer key.
3. In n8n, create a new **APIMODELS API** credential:
   - **API Key**: Paste your key.
   - **Base URL**: Keep `https://api.apimodels.app` (default).
4. Click **Save** — n8n automatically verifies your key against `GET /v1/balance`.

## Compatibility

- Built with `@n8n/node-cli` (`n8nNodesApiVersion: 1`, `strict: true` n8n Cloud verified declarative architecture, zero external runtime dependencies).
- Tested with n8n `1.60+` and `2.x`.

## Usage

### Asynchronous Video Generation Pattern

Video models render 3–60 second clips asynchronously:

1. Add **APIMODELS** (`Video -> Create Generation`) to submit the job and receive `data.taskId` (or pass a **Callback URL** pointing to an n8n Webhook node for zero-polling event-driven workflows).
2. Add an n8n **Wait** node (`12–15 seconds`), followed by **APIMODELS** (`Video -> Get Task Status`) using `={{ $json.data.taskId }}`.
3. Add an **If** node checking whether `data.status` equals `SUCCESS` (if still `PROCESSING`, loop back to **Wait**).

## Resources

- [APIMODELS API Documentation](https://apimodels.app/docs)
- [Kling 4.5 API Reference](https://apimodels.app/docs/kling-4-5)
- [PixVerse V7 API Reference](https://apimodels.app/docs/pixverse-v7)
- [n8n Community Nodes Documentation](https://docs.n8n.io/integrations/#community-nodes)

## Version history

- **0.1.0** — Initial declarative release with Video (`Create Generation`, `Get Task Status`, `Upgrade Kling 4.5 Draft`), Image (`Generate`), Audio (`Generate Speech`), Chat (`Create Completion`), and Account (`Get Balance`, `Get Many Models`) operations plus AI Agent tool support.
