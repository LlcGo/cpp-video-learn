# C++ 实时监控查看 — Resources

## Knowledge

- [FFmpeg Protocols: RTSP](https://ffmpeg.org/ffmpeg-protocols.html#rtsp)
  官方协议文档：RTSP URL 形态、`rtsp_transport`（udp/tcp/http…）、demuxer 选项。Use for: 用 libavformat 打开摄像头/NVR 流时的参数与行为边界。
- [FFmpeg Formats: fflags / max_delay](https://www.ffmpeg.org/ffmpeg-formats.html)
  官方格式选项：`nobuffer`、`max_delay` 等与输入分析缓冲相关的开关。Use for: 解释「点播默认可多缓冲、直播必须压延迟」。
- [IETF RFC 2326 — RTSP](https://www.rfc-editor.org/rfc/rfc2326)
  RTSP 控制面原规范（DESCRIBE / SETUP / PLAY / TEARDOWN）。Use for: 理解「控制信令」与「媒体载荷」为何是两件事。
- [IETF RFC 3550 — RTP](https://www.rfc-editor.org/rfc/rfc3550)
  RTP/RTCP：实时载荷与反馈。Use for: 监控场景里画面真正怎么走在网上。
- [ONVIF Streaming Spec](https://www.onvif.org/specs/stream/ONVIF-Streaming-Spec.pdf)
  安防业界流媒体分层（控制面 / 媒体面）；设备管理走 ONVIF，实时画面通常仍落到 RTSP/RTP。Use for: 产品语境下「找流地址」与「播流」的分工。
- [Android MediaCodec](https://developer.android.com/reference/android/media/MediaCodec)
  官方硬解 API：输入输出缓冲、Surface 渲染路径。Use for: 手机端 C++/NDK 解码与显示的目标接口（相对桌面 SDL）。
- [Android NDK media (AMediaCodec)](https://developer.android.com/ndk/reference/group/media)
  NDK 侧编解码入口。Use for: App 里 C++ 核心如何调用系统硬解。
- [MediaMTX Install](https://mediamtx.org/docs/kickoff/install)
  本地拉起 RTSP/RTMP/… 服务（含 Docker 示例与 `8554` 端口）。Use for: 没有摄像头时搭假监控源。
- [MediaMTX — Publish with FFmpeg](https://mediamtx.org/docs/publish/ffmpeg)
  用 FFmpeg 向 MediaMTX 推 RTSP 等。Use for: 桌面验证「能打开 RTSP」的推流侧命令。
- [ffplay Documentation](https://ffmpeg.org/ffplay.html)
  官方播放器工具。Use for: 改 C++ 之前先确认 URL 本身可播。

## Wisdom (Communities)

- [FFmpeg user / devel lists](https://ffmpeg.org/contact.html)
  协议与 demux 行为的一手讨论场。Use for: RTSP 兼容性、奇怪摄像头 SDP 问题。
- [r/ffmpeg](https://www.reddit.com/r/ffmpeg/)
  命令行与集成排障。Use for: 快速验证某路 RTSP 能否被 FFmpeg 打开。
- [Stack Overflow — tag ffmpeg / android-ndk](https://stackoverflow.com/questions/tagged/ffmpeg+android-ndk)
  具体集成报错。Use for: 构建与链接问题；对架构结论仍以官方文档为准。

## Gaps

- 尚未选定首发手机平台（Android / iOS / 双端）与 UI 壳（纯原生 / Qt / Flutter+JNI）；选完后需补该平台 Surface/Metal 与权限相关权威文档。
- 具体摄像头品牌的私有取流方式未收录；默认以「标准 RTSP URI」为第一目标。
