// Turns textbook PDF pages into JPEG pictures, using only what macOS ships with.
// usage: swift render.swift <pdf> count
//        swift render.swift <pdf> <from> <to> <out folder>
import AppKit
import Foundation
import PDFKit

let args = CommandLine.arguments
guard args.count >= 3, let doc = PDFDocument(url: URL(fileURLWithPath: args[1])) else {
    FileHandle.standardError.write("cannot open PDF\n".data(using: .utf8)!)
    exit(2)
}
if args[2] == "count" {
    print(doc.pageCount)
    exit(0)
}
guard args.count >= 5, let from = Int(args[2]), let to = Int(args[3]), from >= 1, to >= from else {
    FileHandle.standardError.write("usage: render.swift <pdf> <from> <to> <out folder>\n".data(using: .utf8)!)
    exit(2)
}
let pixelsWide = 1400
for number in from...min(to, doc.pageCount) {
    guard let page = doc.page(at: number - 1) else { continue }
    let box = page.bounds(for: .mediaBox)
    let pixelsHigh = Int(box.height * CGFloat(pixelsWide) / box.width)
    guard let rep = NSBitmapImageRep(
        bitmapDataPlanes: nil, pixelsWide: pixelsWide, pixelsHigh: pixelsHigh, bitsPerSample: 8,
        samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
        bytesPerRow: 0, bitsPerPixel: 0),
        let context = NSGraphicsContext(bitmapImageRep: rep)
    else { continue }
    let cg = context.cgContext
    cg.setFillColor(NSColor.white.cgColor)
    cg.fill(CGRect(x: 0, y: 0, width: pixelsWide, height: pixelsHigh))
    cg.scaleBy(x: CGFloat(pixelsWide) / box.width, y: CGFloat(pixelsHigh) / box.height)
    cg.translateBy(x: -box.minX, y: -box.minY)
    page.draw(with: .mediaBox, to: cg)
    guard let data = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.8]) else { continue }
    try data.write(to: URL(fileURLWithPath: "\(args[4])/p\(number).jpg"))
}
