import { afterEach, beforeAll, describe, expect, test } from "vitest";
import { setScreenReaderMode } from "../src/modes/interactive/accessibility.ts";
import { CompactedHistoryNoticeComponent } from "../src/modes/interactive/components/compacted-history-notice.ts";
import { initTheme } from "../src/modes/interactive/theme/theme.ts";
import { stripAnsi } from "../src/utils/ansi.ts";

const BODY =
	"Messages before this point (1,234 tokens) were compacted into the summary below. /tree shows the full history.";

function render(component: CompactedHistoryNoticeComponent): string[] {
	return component.render(200).map((line) => stripAnsi(line).trimEnd());
}

describe("compacted history notice", () => {
	beforeAll(() => {
		initTheme("dark");
	});

	afterEach(() => {
		setScreenReaderMode(undefined);
	});

	test("renders a padded box with a bracketed label in normal mode", () => {
		expect(render(new CompactedHistoryNoticeComponent(1234, 1))).toEqual([
			"",
			" [earlier messages compacted]",
			"",
			` ${BODY}`,
			"",
		]);
	});

	test("renders one labeled line without padding in flat screen reader mode", () => {
		setScreenReaderMode("flat");
		const component = new CompactedHistoryNoticeComponent(1234, 1);
		expect(render(component)).toEqual([`Earlier messages compacted: ${BODY}`]);
		component.setOutputPad(1);
		expect(render(component)).toEqual([`Earlier messages compacted: ${BODY}`]);
	});
});
