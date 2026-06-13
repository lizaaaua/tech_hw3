# Homework 3: Docker and Bash

This project contains a CSV data generator and an HTML report generator.

## Project structure

- `generator/` - Python script and Dockerfile for creating `data/data.csv`.
- `reporter/` - Node.js script, `package.json`, and Dockerfile for creating `data/report.html`.
- `data/` - shared host directory mounted into Docker containers.
- `local_data/` - directory for local generator debugging.
- `run.sh` - main script with all commands.

## Commands

Before running commands in GitHub Codespaces, make the script executable:

```bash
chmod +x run.sh
```

Build and run the generator:

```bash
./run.sh build_generator
./run.sh run_generator
```

Create local debug data:

```bash
./run.sh create_local_data
```

Build and run the reporter:

```bash
./run.sh build_reporter
./run.sh run_reporter
```

Additional commands:

```bash
./run.sh structure
./run.sh clear_data
./run.sh inside_generator
./run.sh inside_reporter
```

## Opening the HTML report in GitHub Codespaces

1. Generate the CSV and HTML files:

```bash
./run.sh build_generator
./run.sh run_generator
./run.sh build_reporter
./run.sh run_reporter
```

2. Start the web server:

```bash
./run.sh report_server
```

3. Codespaces will detect port `8080` and show it in the `Ports` tab.

4. In the `Ports` tab, set port `8080` visibility to public if needed.

5. Click the forwarded address for port `8080`. The browser opens the Nginx server that serves files from the local `data/` directory.

6. Open `/report.html` in that forwarded address. For example:

```text
https://your-codespace-name-8080.app.github.dev/report.html
```

The chain is: browser on your computer -> forwarded Codespaces port 8080 -> Docker container with Nginx -> mounted host directory `data/` -> `report.html`.

