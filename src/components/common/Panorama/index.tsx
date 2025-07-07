import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

import px from "@/assets/panorama/panorama_1.png";
import nx from "@/assets/panorama/panorama_3.png";
import py from "@/assets/panorama/panorama_4.png";
import ny from "@/assets/panorama/panorama_5.png";
import pz from "@/assets/panorama/panorama_0.png";
import nz from "@/assets/panorama/panorama_2.png";

import "./panorama.scss";
import { createClassName } from "@/utils/create-class-name";

interface PanoramaProps {
    className?: string;
    style?: React.CSSProperties;
    id?: string;
}

const Panorama = ({
    className,
    style,
    id = ""
}: PanoramaProps) => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mountNode = mountRef.current;
        if (!mountNode) return;

        mountNode.innerHTML = '';

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mountNode.clientWidth / mountNode.clientHeight, 0.1, 1000);
        camera.position.z = 0.01;

        const renderer = new THREE.WebGLRenderer();
        renderer.setSize(mountNode.clientWidth, mountNode.clientHeight);
        mountNode.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enabled = false;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.2;

        const loader = new THREE.CubeTextureLoader();
        const texture = loader.load([ px, nx, py, ny, pz, nz ]);
        scene.background = texture;

        let needsResize = false;

        const observer = new ResizeObserver(() => {
            needsResize = true;
        });
        observer.observe(mountNode);

        const animate = () => {
            requestAnimationFrame(animate);

            if (needsResize) {
                renderer.setSize(mountNode.clientWidth, mountNode.clientHeight);
                camera.aspect = mountNode.clientWidth / mountNode.clientHeight;
                camera.updateProjectionMatrix();
                needsResize = false;
            }

            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            observer.disconnect();
            if (mountNode) {
                mountNode.removeChild(renderer.domElement);
            }
        };
    }, []);

    // 4. 컴포넌트의 최상위 div가 부모 크기를 100% 채우도록 스타일 설정
    return <div ref={mountRef} className={createClassName(className, "panorama")} id={id} style={{ ...style, width: '100%', height: '100%' }} />;
};

// 파일 이름이 panorama.tsx 이므로, export default Panorama; 가 더 명확할 수 있습니다.
// 하지만 파일 이름과 맞춰 Panorama로 수정합니다.
export default Panorama;