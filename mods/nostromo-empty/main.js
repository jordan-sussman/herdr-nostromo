import { View, div } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { theme } from "herdr";

// The sheet when no space is open. nostromo-tabs shows it in place of the tab block, because a block
// can't round its corners and a rounded parent would switch off the pane corners.
export default class Empty extends View {
  render() {
    const t = theme();
    return v_flex().size_full().items_center().justify_center().gap(8)
      .child(h_flex().gap(8).items_center().font_family("IBM Plex Mono").text_size(13).font_semibold().text_color(t.working)
        .child("AWAITING INSTRUCTION")
        .child(div().w(8).h(14).bg(t.working).loop("opacity", { from: 4, to: -3, period: 1060, easing: "linear" })))
      .child(div().text_size(15).font_semibold().text_color(t.foreground).child("No space open"))
      .child(div().text_size(13).text_color(t.muted).child("A space keeps a folder, its terminals, and its agents together."));
  }
}
