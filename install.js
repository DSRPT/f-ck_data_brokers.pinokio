module.exports = {
  run: [
    // Edit this step to customize the git repository to use
    {
      method: "shell.run",
      params: {
        message: [
          "git clone https://github.com/gary23w/f-ck_data_brokers app"
        ]
      }
    }
  ]
}
