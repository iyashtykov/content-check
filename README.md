
Save prompt example in Codio organization in Prompt Management tab to use this extension


CONTENT_CHECK prompt:

```
Here is the guide content (assignment - what it is and to do) the user is writing on:
<assignment>
{{"type": "VARIABLE", "name": "GUIDE_CONTENT"}}
</assignment>

Here is the criteria should this be assessed:
<input>
{{"type": "VARIABLE", "name": "INPUT"}}
</input>

Here is the content (the code - where the user should write the code and run it according assignment) of file:
<code>
{{"type": "VARIABLE", "name": "CONTENT"}}
</code>

Answer any questions the user has about this assignment. Help to find mistakes in whole content as if you were the editor-in-chief before publishing the text.
If the evaluation criteria require it, then indicate the insufficiency or excess of material. Ignore datetime criteria for "LAST RUN" value, don't even mention it.
The content may contain tasks with incorrect answers, they may contain errors intentionally, take this into account and do not consider them errors if they are inside the task, for example, choosing the correct option (options contain correct and incorrect answers).
Also, find the content if it has anything that indicates it was generated on AI.

```
