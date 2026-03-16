import { app } from "/scripts/app.js";

app.registerExtension({
    name: "AttentionCouple|cgem156",
    async beforeRegisterNodeDef(nodeType, nodeData) {
        if (nodeData.name !== "AttentionCouple|cgem156") {
            return;
        }

        const ensureFixedInputs = function () {
            const fixedInputs = [
                ["cond_1", "CONDITIONING"],
                ["mask_1", "MASK"],
                ["cond_2", "CONDITIONING"],
                ["mask_2", "MASK"],
            ];

            if (!this.inputs) {
                return;
            }

            for (const [name, type] of fixedInputs) {
                const exists = this.inputs.some((input) => input?.name === name);
                if (!exists) {
                    this.addInput(name, type);
                }
            }
        };

        const onNodeCreated = nodeType.prototype.onNodeCreated;
        nodeType.prototype.onNodeCreated = function () {
            const r = onNodeCreated?.apply?.(this, arguments);

            // Ensure fixed static inputs on newly created nodes.
            ensureFixedInputs.call(this);

            return r;
        };

        const onConfigure = nodeType.prototype.onConfigure;
        nodeType.prototype.onConfigure = function () {
            const r = onConfigure?.apply?.(this, arguments);

            // Upgrade legacy nodes loaded from older workflows.
            ensureFixedInputs.call(this);

            return r;
        };
    },
});
