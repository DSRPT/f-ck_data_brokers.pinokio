module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "python fuck_data_brokers.py",
        // The script is an interactive terminal menu, so keep the shell open for input.
        input: true
      }
    }
  ]
}
