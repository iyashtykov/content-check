(async function(codioIDE, window) {

  const systemPrompt = "You are a help assistant"
  codioIDE.coachBot.register("askCheckSyntax", "Check syntax", onButtonPress)
  async function onButtonPress() {
    const context = await codioIDE.coachBot.getContext()
    const input = "Analyze all content for syntax errors and highlight any that occur, both in the guide content and in the code itself. If some part of the text is not on topic, please indicate that too."
    const userPrompt = "{% prompt 'CONTENT_CHECK' %}"

    const result = await codioIDE.coachBot.ask({
      systemPrompt: systemPrompt,
      userPrompt: userPrompt,
      vars: {
        "GUIDE_CONTENT": context.guidesPage.content,
        "CONTENT": context?.files[0]?.content ?? "",
        "INPUT": input
      }
    })

  }
})(window.codioIDE, window)
