import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { RUBRICS, getRubric } from "../src/rubrics.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

// Mirrors each category's offline jev-score-*.mjs dimLabels / scores.json.
const EXPECTED = {
  "pelican-bicycle": { pelican: "鹈鹕还原", bicycle: "单车结构", riding: "骑行姿态", scene: "场景构图" },
  "jellyfish-float": { translucency: "伞体通透感", tentacles: "柔体律动", light: "水下光线", beauty: "整体美感" },
  "penguin-ski-jump": { flight: "起跳腾空", camera: "相机跟随", scene: "场景阴影", penguin: "企鹅姿态" },
  "whale-over-city": { scale: "尺度反差", occlusion: "穿云遮挡", whale: "鲸鱼造型", scene: "城市氛围" },
  "elephant-tightrope": { weight: "重量感 / 配重", wire: "钢丝张力", elephant: "大象造型", scene: "场景氛围" },
  "octopus-drummer": { arms: "八腕分配", drumming: "打击协调", kit: "鼓组完整", beauty: "整体美感" },
  "rhino-orbit": { rhino: "犀牛造型", orbit: "轨道运动", earth: "地球质感", scene: "场景氛围" },
  "lion-fire-hoop": { arc: "跳跃弧线", through: "穿圈时机", fire: "火圈效果", scene: "造型与场景" },
  roadster: { vehicle: "整车还原", starman: "Starman 姿态", space: "太空场景", flight: "飞行动力学" },
  "sht-tmd": { fidelity: "造型还原", physics: "工程物理", visual: "三维表现", hud: "信息交互", city: "城市环境" },
  "forest-cabin": { construction: "构造还原", material: "材质细节", light: "室内光影", presentation: "呈现与漫游" },
};

test("every built-in category has its own matching rubric", () => {
  const build = readFileSync(join(ROOT, "build.mjs"), "utf8");
  const slugs = [...build.matchAll(/^\s*slug: "([^"]+)",/gm)].map((m) => m[1]);
  assert.deepEqual(slugs, Object.keys(EXPECTED));
  for (const slug of slugs) {
    const rubric = getRubric(slug);
    assert.deepEqual(rubric.dimLabels, EXPECTED[slug], slug);
    assert.deepEqual(Object.keys(rubric.dims), Object.keys(EXPECTED[slug]), slug);
    const total = Object.values(rubric.dims).reduce((sum, d) => sum + d.weight, 0);
    assert.equal(total, 100, slug + " weights");
    assert.equal(RUBRICS[slug], rubric, slug);
  }
});

test("unknown custom prompts still use the generic fallback", () => {
  const rubric = getRubric("custom-prompt", "make a tiny interactive garden");
  assert.deepEqual(rubric.dimLabels, {
    subject: "主体还原", motion: "动态表现", scene: "场景氛围", beauty: "整体美感",
  });
  assert.match(rubric.task, /tiny interactive garden/);
});
