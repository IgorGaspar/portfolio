import { afterEach, describe, expect, it, vi } from "vitest";
import { Clock, warn } from "three";
import { forwardThreeMessage } from "@/components/three/three-console";

describe("three console filter", () => {
  afterEach(() => vi.restoreAllMocks());

  it("drops the THREE.Clock deprecation that @react-three/fiber triggers", () => {
    const spy = vi.spyOn(console, "warn").mockImplementation(() => {});
    new Clock();
    expect(spy).not.toHaveBeenCalled();
  });

  it("still forwards every other three.js message", () => {
    const spy = vi.spyOn(console, "warn").mockImplementation(() => {});
    warn("WebGLRenderer: something else.");
    expect(spy).toHaveBeenCalledWith("THREE.WebGLRenderer: something else.");
  });

  it("keeps errors and logs on their own channels", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    forwardThreeMessage("error", "THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.");
    expect(error).toHaveBeenCalledOnce();
  });
});
