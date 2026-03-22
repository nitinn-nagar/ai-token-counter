// ============================================
// AI Token Counter & Cost Calculator
// ============================================

(function() {
    'use strict';

    // ============================================
// Model Pricing Data (per 1K tokens) - Updated January 2026
// ============================================
const MODEL_PRICING = {
    // OpenAI - Latest Models
    'gpt-4.5-preview': {
        provider: 'OpenAI',
        input: 0.075,
        output: 0.15,
        name: 'GPT-4.5 Preview'
    },
    'gpt-4o': {
        provider: 'OpenAI',
        input: 0.0025,
        output: 0.01,
        name: 'GPT-4o'
    },
    'gpt-4o-mini': {
        provider: 'OpenAI',
        input: 0.00015,
        output: 0.0006,
        name: 'GPT-4o Mini'
    },
    'o1': {
        provider: 'OpenAI',
        input: 0.015,
        output: 0.06,
        name: 'o1'
    },
    'o1-mini': {
        provider: 'OpenAI',
        input: 0.003,
        output: 0.012,
        name: 'o1-mini'
    },
    'o1-pro': {
        provider: 'OpenAI',
        input: 0.15,
        output: 0.60,
        name: 'o1-pro'
    },
    'o3-mini': {
        provider: 'OpenAI',
        input: 0.0011,
        output: 0.0044,
        name: 'o3-mini'
    },
    'gpt-4-turbo': {
        provider: 'OpenAI',
        input: 0.01,
        output: 0.03,
        name: 'GPT-4 Turbo'
    },
    'gpt-3.5-turbo': {
        provider: 'OpenAI',
        input: 0.0005,
        output: 0.0015,
        name: 'GPT-3.5 Turbo'
    },

    // Anthropic - Claude Models
    'claude-3.5-sonnet': {
        provider: 'Anthropic',
        input: 0.003,
        output: 0.015,
        name: 'Claude 3.5 Sonnet'
    },
    'claude-3.5-haiku': {
        provider: 'Anthropic',
        input: 0.0008,
        output: 0.004,
        name: 'Claude 3.5 Haiku'
    },
    'claude-3-opus': {
        provider: 'Anthropic',
        input: 0.015,
        output: 0.075,
        name: 'Claude 3 Opus'
    },
    'claude-3-sonnet': {
        provider: 'Anthropic',
        input: 0.003,
        output: 0.015,
        name: 'Claude 3 Sonnet'
    },
    'claude-3-haiku': {
        provider: 'Anthropic',
        input: 0.00025,
        output: 0.00125,
        name: 'Claude 3 Haiku'
    },

    // Google - Gemini Models
    'gemini-2.0-flash': {
        provider: 'Google',
        input: 0.0001,
        output: 0.0004,
        name: 'Gemini 2.0 Flash'
    },
    'gemini-2.0-flash-lite': {
        provider: 'Google',
        input: 0.000075,
        output: 0.0003,
        name: 'Gemini 2.0 Flash Lite'
    },
    'gemini-1.5-pro': {
        provider: 'Google',
        input: 0.00125,
        output: 0.005,
        name: 'Gemini 1.5 Pro'
    },
    'gemini-1.5-flash': {
        provider: 'Google',
        input: 0.000075,
        output: 0.0003,
        name: 'Gemini 1.5 Flash'
    },
    'gemini-1.5-flash-8b': {
        provider: 'Google',
        input: 0.0000375,
        output: 0.00015,
        name: 'Gemini 1.5 Flash 8B'
    },

    // Meta - Llama Models (via API providers like Together, Groq, etc.)
    'llama-3.3-70b': {
        provider: 'Meta',
        input: 0.0008,
        output: 0.0008,
        name: 'Llama 3.3 70B'
    },
    'llama-3.2-90b-vision': {
        provider: 'Meta',
        input: 0.0012,
        output: 0.0012,
        name: 'Llama 3.2 90B Vision'
    },
    'llama-3.2-11b-vision': {
        provider: 'Meta',
        input: 0.00018,
        output: 0.00018,
        name: 'Llama 3.2 11B Vision'
    },
    'llama-3.2-3b': {
        provider: 'Meta',
        input: 0.00006,
        output: 0.00006,
        name: 'Llama 3.2 3B'
    },
    'llama-3.2-1b': {
        provider: 'Meta',
        input: 0.00004,
        output: 0.00004,
        name: 'Llama 3.2 1B'
    },
    'llama-3.1-405b': {
        provider: 'Meta',
        input: 0.003,
        output: 0.003,
        name: 'Llama 3.1 405B'
    },
    'llama-3.1-70b': {
        provider: 'Meta',
        input: 0.0008,
        output: 0.0008,
        name: 'Llama 3.1 70B'
    },
    'llama-3.1-8b': {
        provider: 'Meta',
        input: 0.0001,
        output: 0.0001,
        name: 'Llama 3.1 8B'
    },

    // Mistral
    'mistral-large': {
        provider: 'Mistral',
        input: 0.002,
        output: 0.006,
        name: 'Mistral Large'
    },
    'mistral-small': {
        provider: 'Mistral',
        input: 0.0002,
        output: 0.0006,
        name: 'Mistral Small'
    },
    'mistral-nemo': {
        provider: 'Mistral',
        input: 0.00015,
        output: 0.00015,
        name: 'Mistral Nemo'
    },
    'codestral': {
        provider: 'Mistral',
        input: 0.0002,
        output: 0.0006,
        name: 'Codestral'
    },

    // xAI - Grok
    'grok-2': {
        provider: 'xAI',
        input: 0.002,
        output: 0.01,
        name: 'Grok 2'
    },
    'grok-2-mini': {
        provider: 'xAI',
        input: 0.0002,
        output: 0.001,
        name: 'Grok 2 Mini'
    },

    // DeepSeek
    'deepseek-v3': {
        provider: 'DeepSeek',
        input: 0.00014,
        output: 0.00028,
        name: 'DeepSeek V3'
    },
    'deepseek-r1': {
        provider: 'DeepSeek',
        input: 0.00055,
        output: 0.00219,
        name: 'DeepSeek R1'
    },
    'deepseek-r1-distill-llama-70b': {
        provider: 'DeepSeek',
        input: 0.00023,
        output: 0.00069,
        name: 'DeepSeek R1 Distill 70B'
    },

    // Cohere
    'command-r-plus': {
        provider: 'Cohere',
        input: 0.0025,
        output: 0.01,
        name: 'Command R+'
    },
    'command-r': {
        provider: 'Cohere',
        input: 0.00015,
        output: 0.0006,
        name: 'Command R'
    },

    // Perplexity
    'sonar-pro': {
        provider: 'Perplexity',
        input: 0.003,
        output: 0.015,
        name: 'Sonar Pro'
    },
    'sonar': {
        provider: 'Perplexity',
        input: 0.001,
        output: 0.001,
        name: 'Sonar'
    }
};

    // ============================================
    // DOM Elements
    // ============================================
    const textInput = document.getElementById('text-input');
    const charCount = document.getElementById('char-count');
    const wordCount = document.getElementById('word-count');
    const tokenCountEl = document.getElementById('token-count');
    const tokenNote = document.getElementById('token-note');
    const modelSelect = document.getElementById('model-select');
    const outputTokensInput = document.getElementById('output-tokens');
    const inputTokensDisplay = document.getElementById('input-tokens-display');
    const outputTokensDisplay = document.getElementById('output-tokens-display');
    const inputCost = document.getElementById('input-cost');
    const outputCost = document.getElementById('output-cost');
    const totalCost = document.getElementById('total-cost');
    const cost100 = document.getElementById('cost-100');
    const cost1000 = document.getElementById('cost-1000');
    const cost10000 = document.getElementById('cost-10000');
    const comparisonTbody = document.getElementById('comparison-tbody');
    const pasteBtn = document.getElementById('paste-btn');
    const clearBtn = document.getElementById('clear-btn');
    const copyResultsBtn = document.getElementById('copy-results');
    const copyMessage = document.getElementById('copy-message');

    // ============================================
    // State
    // ============================================
    let currentTokenCount = 0;
    let currentOutputTokens = 500;
    let currentModel = 'gpt-4o';

    // ============================================
    // Initialize
    // ============================================
    function init() {
        // Event listeners
        textInput.addEventListener('input', handleTextChange);
        modelSelect.addEventListener('change', handleModelChange);
        outputTokensInput.addEventListener('input', handleOutputChange);
        pasteBtn.addEventListener('click', handlePaste);
        clearBtn.addEventListener('click', handleClear);
        copyResultsBtn.addEventListener('click', handleCopyResults);

        // Initial calculation
        calculate();
        updateComparisonTable();
    }

    // ============================================
    // Event Handlers
    // ============================================
    function handleTextChange() {
        const text = textInput.value;
        
        // Update character and word count
        charCount.textContent = `${text.length.toLocaleString()} characters`;
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        wordCount.textContent = `${words.toLocaleString()} words`;

        // Count tokens
        currentTokenCount = window.TiktokenLite.countTokens(text);
        
        calculate();
        updateComparisonTable();
    }

    function handleModelChange() {
        currentModel = modelSelect.value;
        calculate();
    }

    function handleOutputChange() {
        const value = parseInt(outputTokensInput.value) || 0;
        currentOutputTokens = Math.max(0, Math.min(100000, value));
        outputTokensInput.value = currentOutputTokens;
        calculate();
        updateComparisonTable();
    }

    async function handlePaste() {
        try {
            const text = await navigator.clipboard.readText();
            textInput.value = text;
            handleTextChange();
            textInput.focus();
        } catch (err) {
            // Fallback: focus textarea for manual paste
            textInput.focus();
            showMessage('Press Ctrl+V to paste');
        }
    }

    function handleClear() {
        textInput.value = '';
        handleTextChange();
        textInput.focus();
    }

    function handleCopyResults() {
        const text = getResultsText();
        copyToClipboard(text);
    }

    // ============================================
    // Calculations
    // ============================================
    function calculate() {
        const model = MODEL_PRICING[currentModel];
        const inputTokens = currentTokenCount;
        const outputTokens = currentOutputTokens;

        // Update token display
        tokenCountEl.textContent = inputTokens.toLocaleString();
        inputTokensDisplay.textContent = inputTokens.toLocaleString();
        outputTokensDisplay.textContent = outputTokens.toLocaleString();

        // Update token note
        if (inputTokens === 0) {
            tokenNote.textContent = 'Enter text to count tokens';
        } else {
            const approxWords = Math.round(inputTokens * 0.75);
            tokenNote.textContent = `≈ ${approxWords.toLocaleString()} words`;
        }

        // Calculate costs
        const inputCostValue = (inputTokens / 1000) * model.input;
        const outputCostValue = (outputTokens / 1000) * model.output;
        const totalCostValue = inputCostValue + outputCostValue;

        // Update display
        inputCost.textContent = formatCurrency(inputCostValue);
        outputCost.textContent = formatCurrency(outputCostValue);
        totalCost.textContent = formatCurrency(totalCostValue);

        // Projections
        cost100.textContent = formatCurrency(totalCostValue * 100);
        cost1000.textContent = formatCurrency(totalCostValue * 1000);
        cost10000.textContent = formatCurrency(totalCostValue * 10000);
    }

    function updateComparisonTable() {
        const inputTokens = currentTokenCount;
        const outputTokens = currentOutputTokens;

        // Calculate costs for all models
        const results = Object.entries(MODEL_PRICING).map(([id, model]) => {
            const inputCostValue = (inputTokens / 1000) * model.input;
            const outputCostValue = (outputTokens / 1000) * model.output;
            const totalCostValue = inputCostValue + outputCostValue;

            return {
                id,
                name: model.name,
                provider: model.provider,
                inputCost: inputCostValue,
                outputCost: outputCostValue,
                totalCost: totalCostValue
            };
        });

        // Sort by total cost
        results.sort((a, b) => a.totalCost - b.totalCost);

        // Find cheapest
        const cheapestTotal = results[0]?.totalCost || 0;

        // Build table HTML
        let html = '';
        results.forEach((result, index) => {
            const isCheapest = result.totalCost === cheapestTotal && cheapestTotal > 0;
            const rowClass = isCheapest ? 'cheapest' : '';
            
            html += `
                <tr class="${rowClass}">
                    <td><strong>${result.name}</strong></td>
                    <td>${result.provider}</td>
                    <td>${formatCurrency(result.inputCost)}</td>
                    <td>${formatCurrency(result.outputCost)}</td>
                    <td>${formatCurrency(result.totalCost)}${isCheapest ? ' ✓' : ''}</td>
                </tr>
            `;
        });

        comparisonTbody.innerHTML = html;
    }

    // ============================================
    // Utilities
    // ============================================
    function formatCurrency(amount) {
        if (amount === 0) return '\$0.0000';
        if (amount < 0.0001) return '<\$0.0001';
        if (amount < 0.01) return '$' + amount.toFixed(4);
        if (amount < 1) return '$' + amount.toFixed(4);
        if (amount < 10) return '$' + amount.toFixed(3);
        if (amount < 100) return '$' + amount.toFixed(2);
        return '$' + amount.toFixed(2);
    }

    function getResultsText() {
        const model = MODEL_PRICING[currentModel];
        const inputTokens = currentTokenCount;
        const outputTokens = currentOutputTokens;
        const inputCostValue = (inputTokens / 1000) * model.input;
        const outputCostValue = (outputTokens / 1000) * model.output;
        const totalCostValue = inputCostValue + outputCostValue;

        let text = `🔢 AI Token Count Results\n\n`;
        text += `📊 Token Count: ${inputTokens.toLocaleString()} tokens\n`;
        text += `📝 Approximate words: ${Math.round(inputTokens * 0.75).toLocaleString()}\n\n`;
        text += `💰 Cost Estimate (${model.name}):\n`;
        text += `   Input (${inputTokens.toLocaleString()} tokens): ${formatCurrency(inputCostValue)}\n`;
        text += `   Output (${outputTokens.toLocaleString()} tokens): ${formatCurrency(outputCostValue)}\n`;
        text += `   Total per request: ${formatCurrency(totalCostValue)}\n\n`;
        text += `📈 Projections:\n`;
        text += `   100 requests: ${formatCurrency(totalCostValue * 100)}\n`;
        text += `   1,000 requests: ${formatCurrency(totalCostValue * 1000)}\n`;
        text += `   10,000 requests: ${formatCurrency(totalCostValue * 10000)}\n\n`;
        text += `🔗 Calculate yours: ${window.location.href}`;

        return text;
    }

    async function copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            showMessage('✓ Copied to clipboard!');
        } catch (err) {
            // Fallback
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showMessage('✓ Copied to clipboard!');
        }
    }

    function showMessage(msg) {
        copyMessage.textContent = msg;
        setTimeout(() => {
            copyMessage.textContent = '';
        }, 3000);
    }

    // ============================================
    // Start
    // ============================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();