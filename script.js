
// Get HTML Elements

const role = document.getElementById("role");
const task = document.getElementById("task");
const context = document.getElementById("context");
const constraints = document.getElementById("constraints");
const format = document.getElementById("format");

const output = document.getElementById("output");
const message = document.getElementById("message");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const sampleBtn = document.getElementById("sampleBtn");


// Generate Prompt Function

generateBtn.addEventListener("click", function () {

    // Get input values

    const roleValue = role.value.trim();
    const taskValue = task.value.trim();
    const contextValue = context.value.trim();
    const constraintsValue = constraints.value.trim();
    const formatValue = format.value;

    // Check whether all fields are empty

    if (
        !roleValue &&
        !taskValue &&
        !contextValue &&
        !constraintsValue &&
        !formatValue
    ) {
        output.textContent = "Your generated prompt will appear here...";
        message.textContent = "Please enter at least one detail!";
        return;
    }

    // Build the prompt

    let prompt = "";

    if (roleValue) {
        prompt += roleValue + ".\n\n";
    }

    if (taskValue) {
        prompt += "Task: " + taskValue + "\n\n";
    }

    if (contextValue) {
        prompt += "Context: " + contextValue + "\n\n";
    }

    if (constraintsValue) {
        prompt += "Constraints: " + constraintsValue + "\n\n";
    }

    if (formatValue) {
        prompt += "Output Format: " + formatValue + "\n\n";
    }

    // Display generated prompt

    output.textContent = prompt.trim();

    message.textContent = "Prompt generated successfully!";

});


// Copy Prompt Function

copyBtn.addEventListener("click", async function () {

    const promptText = output.textContent;

    if (
        !promptText ||
        promptText === "Your generated prompt will appear here..."
    ) {
        message.textContent = "Please generate a prompt first!";
        return;
    }

    try {

        await navigator.clipboard.writeText(promptText);

        message.textContent = "Prompt copied successfully!";

    } catch (error) {

        // Fallback for clipboard access

        const textArea = document.createElement("textarea");

        textArea.value = promptText;
        document.body.appendChild(textArea);

        textArea.select();
        document.execCommand("copy");

        textArea.remove();

        message.textContent = "Prompt copied successfully!";

    }

});


// Clear All Function

clearBtn.addEventListener("click", function () {

    role.value = "";
    task.value = "";
    context.value = "";
    constraints.value = "";
    format.value = "";

    output.textContent =
        "Your generated prompt will appear here...";

    message.textContent = "All fields cleared!";

});


// Sample Prompt Function

sampleBtn.addEventListener("click", function () {

    role.value =
        "Act as a friendly computer science teacher";

    task.value =
        "Explain artificial intelligence";

    context.value =
        "I am a first-year college student";

    constraints.value =
        "Use simple English and give three examples";

    format.value = "Bullet points";

    message.textContent = "Sample prompt loaded!";

    // Generate the sample prompt

    generateBtn.click();

});
